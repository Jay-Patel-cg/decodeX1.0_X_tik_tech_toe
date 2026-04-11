from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum

class UseCase(str, Enum):
    RETAIL = "retail"
    WAREHOUSE = "warehouse"
    EV_CHARGING = "ev_charging"

class GeoLocation(BaseModel):
    lat: float
    lng: float

class ScoringRequest(BaseModel):
    lat: float
    lng: float
    use_case: UseCase = UseCase.RETAIL

class FactorScore(BaseModel):
    score: float
    value: Any
    description: str

class ScoreBreakdown(BaseModel):
    population_score: FactorScore
    accessibility_score: FactorScore
    competition_score: FactorScore
    environmental_risk_score: FactorScore

class ScoringResponseData(BaseModel):
    final_score: float
    breakdown: ScoreBreakdown
    reasoning: List[str]

class APIResponse(BaseModel):
    success: bool
    data: Optional[Any] = None
    message: str = ""

class ClusterRequest(BaseModel):
    bbox: List[float] # [min_lat, min_lng, max_lat, max_lng]
    resolution: int = 9

class RecommendationRequest(BaseModel):
    business_type: UseCase
    region_bbox: List[float]

class AreaAnalysisRequest(BaseModel):
    geojson: Dict[str, Any]
    use_case: UseCase = UseCase.RETAIL
