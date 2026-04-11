import time
import logging
from fastapi import FastAPI, Depends, Request, APIRouter
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from api import ingestion, analysis
from db.database import engine, Base
from utils.config import settings

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

app = FastAPI(
    title="AI-Powered GeoSpatial Site Readiness Analyzer",
    description="Hackathon-winning Backend API for site suitability, hotspots, and accessibility mapping.",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global Performance Middleware
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    # Add timing to headers
    response.headers["X-Process-Time"] = str(process_time)
    logging.info(f"API {request.method} {request.url.path} completed in {process_time:.4f}s")
    return response

# Standardized Error Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logging.error(f"Global Error Catch: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "data": None,
            "message": f"An internal error occurred: {str(exc)}"
        }
    )

@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        try:
            await conn.execute("CREATE EXTENSION IF NOT EXISTS postgis;")
        except Exception:
            pass
        await conn.run_sync(Base.metadata.create_all)

# Create API router with prefix
api_router = APIRouter(prefix="/api/v1")
api_router.include_router(ingestion.router)
api_router.include_router(analysis.router)

app.include_router(api_router)

@app.get("/")
async def root():
    return {
        "success": True, 
        "data": {"status": "online", "version": "1.1.0"},
        "message": "GeoSpatial Analytics API Ready"
    }
