from typing import Dict, Any
from sqlalchemy.ext.asyncio import AsyncSession
from models.schemas import ScoringParams, ScoringWeights
from services.scoring_service import ScoringService

class RecommendationService:
    # Use-case specific weight sets
    USE_CASE_CONFIGS = {
        "Retail Store": {
            "weights": ScoringWeights(population=0.6, road_access=0.2, competitors=0.1, risk=0.1),
            "radius": 1500,
            "min_pop": 1000
        },
        "Logistics Warehouse": {
            "weights": ScoringWeights(population=0.1, road_access=0.7, competitors=0.1, risk=0.1),
            "radius": 5000,
            "min_pop": 200
        },
        "EV Charging Hub": {
            "weights": ScoringWeights(population=0.3, road_access=0.5, competitors=0.1, risk=0.1),
            "radius": 1000,
            "min_pop": 500
        }
    }

    @staticmethod
    async def get_smart_recommendation(db: AsyncSession, lat: float, lng: float) -> Dict[str, Any]:
        """
        Evaluate a location for multiple use cases and suggest the best one.
        """
        results = {}
        
        for name, config in RecommendationService.USE_CASE_CONFIGS.items():
            params = ScoringParams(
                lat=lat, 
                lng=lng, 
                radius_meters=config["radius"],
                weights=config["weights"],
                min_population_threshold=config["min_pop"]
            )
            score_res = await ScoringService.get_advanced_score(db, params)
            results[name] = score_res["total_score"]

        # Determine the best match
        best_match = max(results, key=results.get)
        best_score = results[best_match]

        if best_score > 75:
            recommendation_text = f"This location is highly recommended for a {best_match}."
        elif best_score > 50:
            recommendation_text = f"This location is potentially suitable for a {best_match} but needs infrastructure improvements."
        else:
            recommendation_text = "This location is currently not optimal for major development."

        return {
            "best_match": best_match,
            "suitability_scores": results,
            "recommendation_text": recommendation_text
        }
