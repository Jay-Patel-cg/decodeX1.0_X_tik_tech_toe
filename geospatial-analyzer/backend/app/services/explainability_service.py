from app.schemas.site_schemas import ScoreBreakdown

class ExplainabilityService:
    def generate_reasons(self, breakdown: ScoreBreakdown) -> list[str]:
        reasons = []
        
        # Population reasoning
        if breakdown.population_score.score > 80:
            reasons.append("High population density provides a strong potential customer base.")
        elif breakdown.population_score.score < 40:
            reasons.append("Low population density may limit organic foot traffic.")

        # Accessibility reasoning
        if breakdown.accessibility_score.score > 80:
            reasons.append("Excellent road accessibility ensures easy customer reach.")
        elif breakdown.accessibility_score.score < 40:
            reasons.append("Poor road proximity might increase logistical costs or reduce visits.")

        # Competition reasoning
        if breakdown.competition_score.score > 80:
            reasons.append("Low competition in the area offers a significant market share opportunity.")
        elif breakdown.competition_score.score < 40:
            reasons.append("Highly saturated market may require aggressive differentiation.")

        # Environmental reasoning
        if breakdown.environmental_risk_score.score > 90:
            reasons.append("Minimal environmental risk detected for this location.")
        else:
            reasons.append("Potential environmental hazards should be reviewed before development.")

        return reasons

explainability_service = ExplainabilityService()
