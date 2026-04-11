from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Dict, Any

class Settings(BaseSettings):
    PROJECT_NAME: str = "GeoSpatial Site Readiness Analyzer"
    API_V1_STR: str = "/api/v1"
    
    # API Keys (Placeholders - to be filled in .env)
    MAPBOX_TOKEN: str = ""
    OSM_OVERPASS_URL: str = "https://overpass-api.de/api/interpreter"
    
    # Redis Configuration
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379
    
    # Scoring Weights (Default for Retail)
    WEIGHTS: Dict[str, Dict[str, float]] = {
        "retail": {
            "population": 0.4,
            "accessibility": 0.3,
            "competition": 0.2,
            "environment": 0.1
        },
        "warehouse": {
            "population": 0.2,
            "accessibility": 0.5,
            "competition": 0.1,
            "environment": 0.2
        },
        "ev_charging": {
            "population": 0.3,
            "accessibility": 0.4,
            "competition": 0.2,
            "environment": 0.1
        }
    }
    
    # Distance Decay Factors (meters)
    DECAY_FACTOR: float = 1000.0
    
    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True)

settings = Settings()
