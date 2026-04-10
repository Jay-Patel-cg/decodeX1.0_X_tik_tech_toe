import os
import shutil
import uuid
import zipfile
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from db.database import get_db
from services.geospatial_service import GeospatialService

router = APIRouter(prefix="/ingestion", tags=["Data Ingestion"])

@router.post("/upload/{layer_type}")
async def upload_dataset(
    layer_type: str, 
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db)
):
    """
    Ingest a geospatial file (GeoJSON, SHP, Zip) for a specific layer.
    """
    # Create temp directory for processing
    temp_dir = f"temp_{uuid.uuid4()}"
    os.makedirs(temp_dir, exist_ok=True)
    temp_path = os.path.join(temp_dir, file.filename)
    
    try:
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Handle ZIP for Shapefiles (shp, dbf, shx ensemble)
        if file.filename.endswith(".zip"):
            with zipfile.ZipFile(temp_path, 'r') as zip_ref:
                zip_ref.extractall(temp_dir)
            # Find the actual .shp file inside
            shp_files = [f for f in os.listdir(temp_dir) if f.endswith(".shp")]
            if not shp_files:
                raise Exception("Zip file must contain a .shp file")
            target_path = os.path.join(temp_dir, shp_files[0])
        else:
            target_path = temp_path

        # Ingest using service
        count = await GeospatialService.ingest_file(db, layer_type, target_path)
        
        return {
            "status": "success",
            "layer": layer_type,
            "features_ingested": count
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Ingestion Failed: {str(e)}")
    finally:
        # Cleanup
        shutil.rmtree(temp_dir, ignore_errors=True)

@router.get("/layers/{layer_type}/preview")
async def preview_nearby(
    layer_type: str,
    lat: float,
    lng: float,
    radius: float = 1000.0,
    db: AsyncSession = Depends(get_db)
):
    features = await GeospatialService.get_nearby_generic(db, lat, lng, layer_type, radius)
    return {
        "count": len(features),
        "features": [row[0] for row in features]
    }
