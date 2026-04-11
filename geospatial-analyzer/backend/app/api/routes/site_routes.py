from fastapi import APIRouter
from app.api.controllers.site_controller import site_controller
from app.schemas.site_schemas import (
    ScoringRequest, APIResponse, ClusterRequest, 
    RecommendationRequest, AreaAnalysisRequest
)
from typing import List

router = APIRouter()

@router.post("/score", response_model=APIResponse)
async def get_site_score(request: ScoringRequest):
    return await site_controller.get_site_score(request)

@router.post("/compare", response_model=APIResponse)
async def compare_sites(requests: List[ScoringRequest]):
    return await site_controller.compare_sites(requests)

@router.post("/isochrone", response_model=APIResponse)
async def get_isochrones(request: ScoringRequest):
    return await site_controller.get_isochrones(request)

@router.post("/clusters", response_model=APIResponse)
async def get_clusters(request: ClusterRequest):
    return await site_controller.get_clusters(request)

@router.post("/recommend", response_model=APIResponse)
async def get_recommendations(request: RecommendationRequest):
    return await site_controller.get_recommendations(request)

@router.post("/analyze-area", response_model=APIResponse)
async def analyze_area(request: AreaAnalysisRequest):
    return APIResponse(success=True, data={"average_score": 75.5}, message="Area analysis completed")

@router.get("/report/{report_id}", response_model=APIResponse)
async def get_report(report_id: str):
    return APIResponse(success=True, data={"id": report_id}, message="Report retrieved")
