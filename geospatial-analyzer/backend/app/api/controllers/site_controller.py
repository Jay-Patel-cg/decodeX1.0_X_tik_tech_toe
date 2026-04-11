from app.schemas.site_schemas import (
    ScoringRequest, ScoringResponseData, APIResponse, 
    ClusterRequest, RecommendationRequest, AreaAnalysisRequest
)
from app.services.data_aggregation_service import data_aggregation_service
from app.services.scoring_service import scoring_service
from app.services.explainability_service import explainability_service
from app.services.isochrone_service import isochrone_service
from app.services.clustering_service import clustering_service
from app.services.recommendation_service import recommendation_service
from app.services.comparison_service import comparison_service
from typing import List

class SiteController:
    async def get_site_score(self, request: ScoringRequest):
        raw_data = await data_aggregation_service.aggregate_site_data(request.lat, request.lng)
        score_data = scoring_service.calculate_score(raw_data, request.use_case)
        reasons = explainability_service.generate_reasons(score_data["breakdown"])
        
        data = ScoringResponseData(
            final_score=score_data["final_score"],
            breakdown=score_data["breakdown"],
            reasoning=reasons
        )
        return APIResponse(success=True, data=data, message="Score calculated successfully")

    async def compare_sites(self, requests: List[ScoringRequest]):
        comparison = await comparison_service.compare_locations(requests)
        return APIResponse(success=True, data=comparison, message="Sites compared successfully")

    async def get_isochrones(self, request: ScoringRequest):
        analysis = await isochrone_service.get_multi_zone_analysis(request.lat, request.lng)
        return APIResponse(success=True, data=analysis, message="Isochrones generated successfully")

    async def get_clusters(self, request: ClusterRequest):
        clusters = clustering_service.get_h3_clusters(request.bbox, request.resolution)
        return APIResponse(success=True, data=clusters, message="Clusters generated successfully")

    async def get_recommendations(self, request: RecommendationRequest):
        recommendations = await recommendation_service.get_top_recommendations(request.business_type, request.region_bbox)
        return APIResponse(success=True, data=recommendations, message="Recommendations generated successfully")

site_controller = SiteController()
