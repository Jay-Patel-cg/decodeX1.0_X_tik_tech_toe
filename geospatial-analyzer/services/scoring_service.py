import math
from typing import Dict, Any
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from geoalchemy2 import Geography
from geoalchemy2.functions import ST_GeogFromText, ST_Distance, ST_DWithin, ST_Intersects
from models.spatial import PopulationLayer, RoadLayer, POILayer, RiskLayer
from models.schemas import ScoringParams, ScoreBreakdown, FactorScore

class ScoringService:
    @staticmethod
    def _generate_summary(total: float, breakdown: Dict[str, Any]) -> str:
        """
        Creates a natural language summary of the site quality.
        """
        if total >= 80:
            quality = "excellent"
        elif total >= 60:
            quality = "good"
        elif total >= 40:
            quality = "average"
        else:
            quality = "poor"

        summary = f"This location shows {quality} potential as a site ({total}/100)."
        
        # Add key highlights
        positives = [k for k, v in breakdown.items() if v.impact == "positive"]
        negatives = [k for k, v in breakdown.items() if v.impact in ["negative", "penalty"]]
        
        if positives:
            summary += f" Key strengths include {', '.join(positives)}."
        if negatives:
            summary += f" Challenges include {', '.join(negatives)}."
            
        return summary

    @staticmethod
    async def get_advanced_score(
        db: AsyncSession, 
        params: ScoringParams
    ) -> Dict[str, Any]:
        """
        Compute site readiness score (0-100) using distance decay and density.
        Enhanced with impact flags and human-friendly reasoning.
        """
        lat, lng = params.lat, params.lng
        weights = params.weights

        # 1. Population Factor
        total_pop = await ScoringService._get_pop_sum(db, lat, lng, params.radius_meters)
        pop_score_val = min(100, (total_pop / 5000) * 100)
        pop_factor = FactorScore(
            value=total_pop,
            score=round(pop_score_val, 2),
            weight=weights.population,
            impact="positive" if pop_score_val > 70 else "neutral",
            description="Population within search radius."
        )

        # 2. Road Access Factor (Distance Decay)
        min_road_dist = await ScoringService._get_min_dist(db, lat, lng, RoadLayer)
        road_score_val = 100 * math.exp(-min_road_dist / 500)
        road_factor = FactorScore(
            value=f"{round(min_road_dist, 2)}m",
            score=round(road_score_val, 2),
            weight=weights.road_access,
            impact="positive" if road_score_val > 80 else "neutral",
            description="Accessibility to the road network."
        )

        # 3. Competitor Factor (Optimal Balance)
        comp_count = await ScoringService._get_count(db, lat, lng, POILayer, params.radius_meters)
        if 2 <= comp_count <= 4:
            comp_score_val = 100
            impact = "positive"
        elif comp_count > 4:
            comp_score_val = max(0, 100 - (comp_count - 4) * 15)
            impact = "negative"
        else:
            comp_score_val = 50
            impact = "neutral"
        
        comp_factor = FactorScore(
            value=comp_count,
            score=round(comp_score_val, 2),
            weight=weights.competitors,
            impact=impact,
            description="Local market saturation and competition status."
        )

        # 4. Environmental Risk Factor
        risk_hits = await ScoringService._check_risk(db, lat, lng)
        risk_penalty = 50 if risk_hits > 0 else 0
        risk_score_val = 100 - risk_penalty
        risk_factor = FactorScore(
            value="High" if risk_hits > 0 else "Low",
            score=float(risk_score_val),
            weight=weights.risk,
            impact="penalty" if risk_hits > 0 else "neutral",
            description="Interference from environmental hazards (Floods, etc)."
        )

        # Weighted calculation
        total = (
            pop_score_val * weights.population +
            road_score_val * weights.road_access +
            comp_score_val * weights.competitors +
            risk_score_val * weights.risk
        )

        # Final Status / Threshold Check
        status = "success"
        if total_pop < params.min_population_threshold:
            status = "Low Coverage Area"

        breakdown = {
            "population": pop_factor,
            "roads": road_factor,
            "competition": comp_factor,
            "environmental_risk": risk_factor
        }

        return {
            "total_score": round(total, 2),
            "status": status,
            "summary": ScoringService._generate_summary(total, breakdown),
            "breakdown": breakdown
        }

    @staticmethod
    async def _get_pop_sum(db: AsyncSession, lat: float, lng: float, radius: float):
        stmt = select(func.sum(PopulationLayer.density)).where(
            ST_DWithin(
                PopulationLayer.geom.cast(Geography),
                ST_GeogFromText(f"POINT({lng} {lat})").cast(Geography),
                radius
            )
        )
        res = await db.execute(stmt)
        return float(res.scalar() or 0)

    @staticmethod
    async def _get_min_dist(db: AsyncSession, lat: float, lng: float, model):
        stmt = select(func.min(ST_Distance(
            model.geom.cast(Geography),
            ST_GeogFromText(f"POINT({lng} {lat})").cast(Geography)
        )))
        res = await db.execute(stmt)
        return float(res.scalar() or 5000.0)

    @staticmethod
    async def _get_count(db: AsyncSession, lat: float, lng: float, model, radius: float):
        stmt = select(func.count(model.id)).where(
            ST_DWithin(
                model.geom.cast(Geography),
                ST_GeogFromText(f"POINT({lng} {lat})").cast(Geography),
                radius
            )
        )
        res = await db.execute(stmt)
        return int(res.scalar() or 0)

    @staticmethod
    async def _check_risk(db: AsyncSession, lat: float, lng: float):
        stmt = select(func.count(RiskLayer.id)).where(
            ST_Intersects(
                RiskLayer.geom, 
                ST_GeogFromText(f"POINT({lng} {lat})")
            )
        )
        res = await db.execute(stmt)
        return int(res.scalar() or 0)
