from sqlalchemy import Column, Integer, String, JSON, Float, Index
from geoalchemy2 import Geometry
from db.database import Base

class PopulationLayer(Base):
    __tablename__ = "population_data"
    id = Column(Integer, primary_key=True)
    density = Column(Float)
    properties = Column(JSON)
    geom = Column(Geometry('POLYGON', srid=4326))
    
    __table_args__ = (
        Index('idx_pop_geom', 'geom', postgresql_using='gist'),
    )

class RoadLayer(Base):
    __tablename__ = "road_networks"
    id = Column(Integer, primary_key=True)
    road_type = Column(String) # Highway, Primary, etc.
    properties = Column(JSON)
    geom = Column(Geometry('LINESTRING', srid=4326))
    
    __table_args__ = (
        Index('idx_roads_geom', 'geom', postgresql_using='gist'),
    )

class POILayer(Base):
    __tablename__ = "competitor_pois"
    id = Column(Integer, primary_key=True)
    brand_name = Column(String)
    properties = Column(JSON)
    geom = Column(Geometry('POINT', srid=4326))
    
    __table_args__ = (
        Index('idx_poi_geom', 'geom', postgresql_using='gist'),
    )

class RiskLayer(Base):
    __tablename__ = "environmental_risk"
    id = Column(Integer, primary_key=True)
    risk_level = Column(String)
    properties = Column(JSON)
    geom = Column(Geometry('POLYGON', srid=4326))
    
    __table_args__ = (
        Index('idx_risk_geom', 'geom', postgresql_using='gist'),
    )

class LandUseLayer(Base):
    __tablename__ = "land_use_zoning"
    id = Column(Integer, primary_key=True)
    zone_type = Column(String) # Commercial, Industrial, etc.
    properties = Column(JSON)
    geom = Column(Geometry('POLYGON', srid=4326))
    
    __table_args__ = (
        Index('idx_landuse_geom', 'geom', postgresql_using='gist'),
    )

class SiteScore(Base):
    __tablename__ = "site_scores"
    id = Column(Integer, primary_key=True, index=True)
    lat = Column(Float)
    lng = Column(Float)
    score = Column(Float)
    details = Column(JSON)  # breakdown of weights and factors
    h3_index = Column(String, index=True)
    geom = Column(Geometry('POINT', srid=4326))
    
    __table_args__ = (
        Index('idx_scores_geom', 'geom', postgresql_using='gist'),
    )
