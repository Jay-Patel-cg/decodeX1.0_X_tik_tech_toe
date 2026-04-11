import math
from app.core.config import settings
from app.schemas.site_schemas import FactorScore, ScoreBreakdown, UseCase

class ScoringService:
    def normalize(self, value: float, min_val: float, max_val: float) -> float:
        """Normalizes a value to 0-1 range."""
        if max_val == min_val:
            return 0.0
        return max(0.0, min(1.0, (value - min_val) / (max_val - min_val)))

    def calculate_distance_decay(self, distance: float, factor: float = settings.DECAY_FACTOR) -> float:
        """Calculates distance decay: score = exp(-distance / factor)."""
        return math.exp(-distance / factor)

    def calculate_score(self, data: dict, use_case: UseCase) -> dict:
        weights = settings.WEIGHTS.get(use_case, settings.WEIGHTS["retail"])
        
        # 1. Population Score (Higher is better)
        # Normalize: 0 to 10000 persons/km2
        raw_pop_score = self.normalize(data["population_density"], 0, 10000)
        pop_score = FactorScore(
            score=round(raw_pop_score * 100, 2),
            value=data["population_density"],
            description="Population density within the immediate catchment area."
        )

        # 2. Accessibility Score (Closer road is better)
        # Using distance decay formula
        raw_acc_score = self.calculate_distance_decay(data["road_distance"])
        acc_score = FactorScore(
            score=round(raw_acc_score * 100, 2),
            value=f"{data['road_distance']}m",
            description="Proximity to the nearest major road node."
        )

        # 3. Competition Score (Less is usually better, but some clustering is okay)
        # Normalize: 0 to 10 competitors
        # Note: Inverted (1 - normalized) for competition penalty
        raw_comp_score = 1.0 - self.normalize(data["competitor_count"], 0, 10)
        comp_score = FactorScore(
            score=round(raw_comp_score * 100, 2),
            value=data["competitor_count"],
            description="Local market saturation and competitor density."
        )

        # 4. Environment Score (Lower risk is better)
        # Inverted risk
        raw_env_score = 1.0 - data["environmental_risk"]
        env_score = FactorScore(
            score=round(raw_env_score * 100, 2),
            value="Low Risk" if data["environmental_risk"] < 0.3 else "High Risk",
            description="Site safety from environmental hazards (Floods, Landslides)."
        )

        # Weighted final score
        final_score = (
            raw_pop_score * weights["population"] +
            raw_acc_score * weights["accessibility"] +
            raw_comp_score * weights["competition"] +
            raw_env_score * weights["environment"]
        ) * 100

        return {
            "final_score": round(final_score, 2),
            "breakdown": ScoreBreakdown(
                population_score=pop_score,
                accessibility_score=acc_score,
                competition_score=comp_score,
                environmental_risk_score=env_score
            )
        }

scoring_service = ScoringService()
