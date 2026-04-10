import json
import geopandas as gpd
from sqlalchemy import select, func, text
from sqlalchemy.ext.asyncio import AsyncSession
from geoalchemy2.functions import ST_DWithin, ST_GeogFromText, ST_Transform
from geoalchemy2.shape import from_shape
from shapely.geometry import shape
from models.spatial import PopulationLayer, RoadLayer, POILayer, RiskLayer, LandUseLayer
from typing import List, Optional, Dict, Any, Type
from db.database import Base

LAYER_MODEL_MAP: Dict[str, Type[Base]] = {
    "population": PopulationLayer,
    "roads": RoadLayer,
    "competitors": POILayer,
    "risk": RiskLayer,
    "landuse": LandUseLayer
}

class GeospatialService:
    @staticmethod
    async def ingest_file(db: AsyncSession, layer_type: str, file_path: str):
        """
        Loads Shapefiles or GeoJSON using GeoPandas and saves to PostGIS.
        Ensures CRS is EPSG:4326.
        """
        if layer_type not in LAYER_MODEL_MAP:
            raise ValueError(f"Invalid layer type: {layer_type}")

        model_class = LAYER_MODEL_MAP[layer_type]
        
        # Load with GeoPandas
        gdf = gpd.read_file(file_path)
        
        # CRS Handling
        if gdf.crs is None:
            gdf.set_crs(epsg=4326, inplace=True)
        elif gdf.crs != "epsg:4326":
            gdf = gdf.to_crs(epsg=4326)

        count = 0
        for _, row in gdf.iterrows():
            # Map columns to model fields
            properties = row.drop("geometry").to_dict()
            
            # Clean up JSON-unsupported types from properties (like Timestamps)
            clean_props = {k: str(v) if not isinstance(v, (int, float, str, dict, list, bool)) else v for k, v in properties.items()}
            
            geom = from_shape(row.geometry, srid=4326)
            
            new_record = model_class(
                geom=geom,
                properties=clean_props
            )
            
            # Specialized field mapping
            if layer_type == "population":
                new_record.density = clean_props.get("density", 0.0)
            elif layer_type == "roads":
                new_record.road_type = clean_props.get("highway", "unknown")
            elif layer_type == "competitors":
                new_record.brand_name = clean_props.get("name", "unknown")
            elif layer_type == "risk":
                new_record.risk_level = clean_props.get("risk", "low")

            db.add(new_record)
            count += 1
            
        await db.commit()
        return count

    @staticmethod
    async def get_nearby_generic(db: AsyncSession, lat: float, lng: float, layer_type: str, radius: float):
        if layer_type not in LAYER_MODEL_MAP: return []
        
        model = LAYER_MODEL_MAP[layer_type]
        point_wkt = f"POINT({lng} {lat})"
        
        from geoalchemy2 import Geography
        stmt = select(model.properties, func.ST_AsGeoJSON(model.geom)).where(
            ST_DWithin(
                model.geom.cast(Geography), 
                ST_GeogFromText(point_wkt).cast(Geography), 
                radius
            )
        )
        
        result = await db.execute(stmt)
        return result.all()

    @staticmethod
    async def get_inventory_stats(db: AsyncSession):
        stats = {}
        for key, model in LAYER_MODEL_MAP.items():
            stmt = select(func.count(model.id))
            res = await db.execute(stmt)
            stats[key] = res.scalar()
        return stats
