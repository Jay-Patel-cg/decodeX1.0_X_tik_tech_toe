from typing import List, Dict, Any
from app.services.data_aggregation_service import data_aggregation_service
from app.services.scoring_service import scoring_service
from app.schemas.site_schemas import UseCase, ScoringRequest

class ComparisonService:
    async def compare_locations(self, locations: List[ScoringRequest]):
        results = []
        for loc in locations:
            raw_data = await data_aggregation_service.aggregate_site_data(loc.lat, loc.lng)
            score_data = scoring_service.calculate_score(raw_data, loc.use_case)
            results.append({
                "location": {"lat": loc.lat, "lng": loc.lng},
                "final_score": score_data["final_score"],
                "use_case": loc.use_case
            })
        
        # Rank by score
        results.sort(key=lambda x: x["final_score"], reverse=True)
        for i, res in enumerate(results):
            res["rank"] = i + 1
            
        return results

comparison_service = ComparisonService()
