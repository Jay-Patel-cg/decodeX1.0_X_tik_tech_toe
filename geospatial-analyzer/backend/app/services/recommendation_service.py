from typing import List
from app.services.clustering_service import clustering_service
from app.services.scoring_service import scoring_service
from app.schemas.site_schemas import UseCase

class RecommendationService:
    async def get_top_recommendations(self, business_type: UseCase, region_bbox: List[float]):
        """
        Suggests top locations based on clustering hotspots and sample scores.
        """
        clusters = clustering_service.get_h3_clusters(region_bbox, resolution=8)
        # Filter for hotspots and sort by score
        hotspots = [c for c in clusters if c["type"] == "hotspot"]
        hotspots.sort(key=lambda x: x["score"], reverse=True)
        
        return hotspots[:5] # Top 5 hotspots

recommendation_service = RecommendationService()
