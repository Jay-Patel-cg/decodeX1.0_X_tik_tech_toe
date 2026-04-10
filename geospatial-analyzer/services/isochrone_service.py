import httpx
import json
from shapely.geometry import Point, mapping
from utils.config import settings
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from geoalchemy2.functions import ST_GeomFromGeoJSON, ST_Intersects, ST_Simplify
from models.spatial import PopulationLayer

class IsochroneService:
    @staticmethod
    async def get_reachability_with_pop(db: AsyncSession, lat: float, lng: float, minutes: int = 15):
        """
        Fetch isochrones with automatic error fallback and SIMPLIFIED spatial joins.
        """
        try:
            iso_geom = await IsochroneService._fetch_osrm(lat, lng, minutes)
        except Exception:
            # FALLBACK: Create a circular 2km buffer if OSRM is down
            iso_geom = mapping(Point(lng, lat).buffer(0.018)) # ~2km approx
            
        # Optimization: Highly complex polygons slow down ST_Intersects. 
        # We simplify the geometry by a small tolerance for faster population summing.
        stmt = select(func.sum(PopulationLayer.density)).where(
            ST_Intersects(
                PopulationLayer.geom,
                ST_Simplify(ST_GeomFromGeoJSON(json.dumps(iso_geom)), 0.0001)
            )
        )
        res = await db.execute(stmt)
        pop_reached = float(res.scalar() or 0)

        return {
            "reached_population": pop_reached,
            "geometry": iso_geom,
            "method": "osrm" if "Exception" not in locals() else "fallback_buffer"
        }

    @staticmethod
    async def _fetch_osrm(lat: float, lng: float, minutes: int):
        url = f"{settings.OSRM_BASE_URL}/{lng},{lat}?contours_minutes={minutes}&polygons=true"
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(url)
            if response.status_code != 200:
                raise Exception("OSRM Failure")
            data = response.json()
            return data["features"][0]["geometry"]
