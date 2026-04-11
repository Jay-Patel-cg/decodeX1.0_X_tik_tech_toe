from pydantic import BaseModel, Field, conint, confloat, validator
from typing import List, Optional, Dict, Any, Union

# Standardized API Response Wrapper
class APIResponse(BaseModel):
    success: bool = True
    data: Optional[Any] = None
    message: Optional[str] = None
    process_time: Optional[float] = None

# Explainable Score Components
class FactorScore(BaseModel):
    value: Any
    score: float
    weight: Optional[float] = None
    impact: str = "neutral" # positive, negative, neutral, penalty
    description: Optional[str] = None

class ScoreBreakdown(BaseModel):
    population: FactorScore
    roads: FactorScore
    competition: FactorScore
    environmental_risk: FactorScore

class ScoringResponse(BaseModel):
    lat: float
    lng: float
    total_score: float
    status: str = "success"
    summary: str = ""
    breakdown: ScoreBreakdown
    h3_index: str

# Weights Configuration
class ScoringWeights(BaseModel):
    population: float = 0.4
    road_access: float = 0.3
    competitors: float = 0.2
    risk: float = 0.1

class ScoringParams(BaseModel):
    lat: float = Field(..., ge=-90, le=90)
    lng: float = Field(..., ge=-180, le=180)
    radius_meters: float = 1000.0
    weights: ScoringWeights = ScoringWeights()
    min_population_threshold: int = 500

# Comparison Params
class ComparisonParams(BaseModel):
    locations: List[ScoringParams]

class IsochroneParams(BaseModel):
    lat: float = Field(..., ge=-90, le=90)
    lng: float = Field(..., ge=-180, le=180)
    minutes: int = 15

# Recommendation Result
class SuitabilityMatch(BaseModel):
    best_match: str
    suitability_scores: Dict[str, float]
    recommendation_text: str

# GeoJSON
class GeoJSONFeature(BaseModel):
    type: str = "Feature"
    geometry: Dict[str, Any]
    properties: Dict[str, Any]

# Site Constraints Result
class SiteConstraints(BaseModel):
    lat: float
    lng: float
    red_flags: List[str]
    safe_to_proceed: bool
    details: Dict[str, Any]

# Heatmap Cell
class HeatmapCell(BaseModel):
    h3_index: str
    avg_score: float
    geometry: Dict[str, Any]

class HeatmapResponse(BaseModel):
    cells: List[HeatmapCell]

# Isochrone Result
class IsochroneResponse(BaseModel):
    center: List[float]
    time_minutes: int
    reached_population: float
    geometry: Dict[str, Any]
    method: str = "osrm"

class GeoJSONResponse(BaseModel):
    type: str = "FeatureCollection"
    features: List[GeoJSONFeature]
