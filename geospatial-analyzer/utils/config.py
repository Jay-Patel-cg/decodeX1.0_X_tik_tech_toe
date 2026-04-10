from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # DATABASE
    DATABASE_URL: str = "postgresql+asyncpg://postgres:Jay%408141@localhost:5432/geospatial_db_tic_test"
    
    # EXTERNAL APIS
    OSRM_BASE_URL: str = "http://router.project-osrm.org/isochrone/v1/driving"
    
    # ANALYTICS CONFIG
    DEFAULT_RADIUS_METERS: float = 1000.0  # 1km
    H3_RESOLUTION: int = 9
    
    # CLUSTERING CONFIG
    DBSCAN_EPS: float = 0.005  # roughly 500m in lat/lng decimal degrees
    DBSCAN_MIN_SAMPLES: int = 3
    
    class Config:
        env_file = ".env"

settings = Settings()
