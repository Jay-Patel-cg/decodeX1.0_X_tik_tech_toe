import time
import asyncio
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Dict, Any, List
from cachetools import TTLCache
from db.database import get_db
from services.scoring_service import ScoringService
from services.clustering_service import ClusteringService
from services.isochrone_service import IsochroneService
from services.h3_service import H3Service
from services.recommendation_service import RecommendationService
from services.geospatial_service import GeospatialService
from models.schemas import (
    ScoringResponse, HeatmapResponse, IsochroneResponse, ScoringParams, 
    GeoJSONResponse, ComparisonParams, SuitabilityMatch, APIResponse, SiteConstraints,
    IsochroneParams
)
from models.spatial import SiteScore, RoadLayer
from geoalchemy2.shape import from_shape
from shapely.geometry import Point

router = APIRouter(prefix="/analysis", tags=["Analysis"])

# 10-minute cache for scoring requests
score_cache = TTLCache(maxsize=1000, ttl=600)

@router.post("/score", response_model=APIResponse)
async def analyze_site(
    params: ScoringParams,
    db: AsyncSession = Depends(get_db)
):
    """
    Compute an explainable 0-100 site readiness score.
    """
    start = time.time()
    cache_key = f"{round(params.lat, 4)}_{round(params.lng, 4)}_{params.radius_meters}"
    if cache_key in score_cache:
        data = score_cache[cache_key]
        return APIResponse(data=data, process_time=time.time() - start)

    result = await ScoringService.get_advanced_score(db, params)
    h3_idx = H3Service.get_hex_from_latlng(params.lat, params.lng)

    # Save to history for clustering/heatmap
    new_entry = SiteScore(
        lat=params.lat, lng=params.lng,
        score=result["total_score"],
        details={k: v.dict() for k, v in result["breakdown"].items()},
        h3_index=h3_idx,
        geom=from_shape(Point(params.lng, params.lat), srid=4326)
    )
    db.add(new_entry)
    await db.commit()

    data = {
        "lat": params.lat,
        "lng": params.lng,
        "total_score": result["total_score"],
        "status": result["status"],
        "summary": result["summary"],
        "breakdown": result["breakdown"],
        "h3_index": h3_idx
    }
    
    score_cache[cache_key] = data
    return APIResponse(data=data, process_time=time.time() - start)

@router.post("/compare", response_model=APIResponse)
async def compare_multiple(
    params: ComparisonParams,
    db: AsyncSession = Depends(get_db)
):
    """
    Compare multiple locations side-by-side (Optimized with Concurrency).
    """
    start = time.time()
    
    # EXECUTE ALL SCORING TASKS IN PARALLEL
    tasks = [ScoringService.get_advanced_score(db, loc) for loc in params.locations]
    all_scores = await asyncio.gather(*tasks)
    
    results = []
    for i, res in enumerate(all_scores):
        loc = params.locations[i]
        results.append({
            "lat": loc.lat,
            "lng": loc.lng,
            "score": res["total_score"],
            "summary": res["summary"],
            "breakdown": res["breakdown"]
        })

    # Pick winner
    winner = max(results, key=lambda x: x["score"])
    
    data = {
        "locations": results,
        "winner": {
            "lat": winner["lat"],
            "lng": winner["lng"],
            "score": winner["score"],
            "reason": winner["summary"]
        }
    }
    return APIResponse(data=data, process_time=time.time() - start)

@router.get("/recommend", response_model=APIResponse)
async def get_site_recommendation(
    lat: float, 
    lng: float,
    db: AsyncSession = Depends(get_db)
):
    """
    Intelligent recommendation based on predefined business use cases.
    """
    start = time.time()
    res = await RecommendationService.get_smart_recommendation(db, lat, lng)
    return APIResponse(data=res, process_time=time.time() - start)

@router.get("/constraints", response_model=APIResponse)
async def check_site_red_flags(
    lat: float, 
    lng: float,
    db: AsyncSession = Depends(get_db)
):
    """
    Identifies 'Red Flags' (Flood Risk, Remote location) that are site deal-breakers.
    """
    start = time.time()
    risk_hits = await ScoringService._check_risk(db, lat, lng)
    road_dist = await ScoringService._get_min_dist(db, lat, lng, RoadLayer)
    
    red_flags = []
    if risk_hits > 0:
        red_flags.append("Critical Hazard: Location falls within a High Environmental Risk zone.")
    if road_dist > 2000:
        red_flags.append(f"Connectivity Issue: Site is located {round(road_dist/1000,1)}km away from any road network.")

    data = {
        "lat": lat,
        "lng": lng,
        "red_flags": red_flags,
        "safe_to_proceed": len(red_flags) == 0,
        "details": {"risk_hits": risk_hits, "min_road_meters": road_dist}
    }
    return APIResponse(data=data, process_time=time.time() - start)

@router.get("/clusters", response_model=APIResponse)
async def get_hotspots(
    min_score: float = 75.0,
    db: AsyncSession = Depends(get_db)
):
    start = time.time()
    res = await ClusteringService.get_hotspot_geojson(db, min_score)
    return APIResponse(data=res, process_time=time.time() - start)

@router.get("/heatmap", response_model=APIResponse)
async def get_heatmap(
    min_lat: float = Query(..., description="Bottom-left Latitude"),
    min_lng: float = Query(..., description="Bottom-left Longitude"),
    max_lat: float = Query(..., description="Top-right Latitude"),
    max_lng: float = Query(..., description="Top-right Longitude"),
    resolution: int = 9,
    db: AsyncSession = Depends(get_db)
):
    """
    Aggregate scores per H3 hex cell within the provided map viewport (BBox).
    """
    start = time.time()
    cells = await H3Service.aggregate_hex_scores_in_bbox(
        db, min_lat, min_lng, max_lat, max_lng, resolution
    )
    return APIResponse(data={"cells": cells}, process_time=time.time() - start)

@router.post("/isochrone", response_model=APIResponse)
async def get_isochrone(
    params: IsochroneParams,
    db: AsyncSession = Depends(get_db)
):
    start = time.time()
    res = await IsochroneService.get_reachability_with_pop(db, params.lat, params.lng, params.minutes)
    if not res:
        raise HTTPException(status_code=404, detail="Could not generate isochrone")
    
    data = {
        "center": [params.lat, params.lng],
        "time_minutes": params.minutes,
        "reached_population": res["reached_population"],
        "geometry": res["geometry"],
        "method": res["method"]
    }
    return APIResponse(data=data, process_time=time.time() - start)

@router.get("/inventory", response_model=APIResponse)
async def get_data_inventory(db: AsyncSession = Depends(get_db)):
    """
    Returns counts for all geospatial data layers currently loaded.
    """
    start = time.time()
    stats = await GeospatialService.get_inventory_stats(db)
    return APIResponse(data=stats, process_time=time.time() - start)
