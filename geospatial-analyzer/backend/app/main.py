from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import site_routes
from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Production-ready GeoSpatial Site Readiness Backend",
    version="2.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routes
app.include_router(site_routes.router, prefix=settings.API_V1_STR, tags=["Geospatial Analysis"])

@app.get("/")
async def root():
    return {
        "success": True, 
        "data": {"status": "online", "version": "2.0.0"},
        "message": "AI-Powered GeoSpatial API Ready"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
