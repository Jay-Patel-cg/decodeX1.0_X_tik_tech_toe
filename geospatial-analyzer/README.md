# AI-Powered GeoSpatial Site Readiness Analyzer (Backend)

## Overview
A production-ready geospatial backend built with FastAPI, PostGIS, and scikit-learn. It evaluates the readiness of potential sites (retail, logistics, infrastructure) based on demographic, road access, and environmental data.

### Tech Stack
- **FastAPI**: Asynchronous high-performance web framework.
- **PostGIS**: Spatial database extension for PostgreSQL.
- **GeoPandas & Shapely**: Geospatial data manipulation and geometric logic.
- **H3**: Uber’s hexagonal spatial indexing system for heatmaps.
- **Scikit-Learn**: DBSCAN clustering for geographic hotspot detection.
- **OSRM**: Accessibility and isochrone analysis.

## Features
- ✅ **Geo Data Ingestion**: API for uploading and indexing GeoJSON layers.
- ✅ **Site Readiness Scoring**: Multi-factor scoring (0-100) using weighted spatial logic.
- ✅ **Hotspot Clustering**: Identify clusters of high-potential sites using DBSCAN.
- ✅ **H3 Grid & Heatmap**: Hexagonal aggregation for large-scale density visualization.
- ✅ **Isochrone API**: Driving accessibility analysis via OSRM.

## Setup Instructions

### Prerequisites
- Docker & Docker Compose
- (Optional) Python 3.10+ (for local development)

### Running with Docker (Recommended)
1. **Initialize Environment**:
   ```bash
   cp .env.example .env
   ```
2. **Launch Infrastructure (PostGIS & API)**:
   ```bash
   docker-compose up --build
   ```
3. **Access API Documentation**:
   - Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
   - Redoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### Running Locally (Development)
1. **Install System Dependencies**:
   - GDAL, PROJ, GEOS (Required for GeoSpatial processing).
2. **Install Python Libraries**:
   ```bash
   pip install -r requirements.txt
   ```
3. **Setup Database**:
   - Ensure a PostGIS server is running.
   - Update `DATABASE_URL` in `.env`.
4. **Start Application**:
   ```bash
   uvicorn main:app --reload
   ```

## API Documentation Quick Start

### 1. Ingest Data
- **Endpoint**: `POST /ingestion/upload?layer_name={name}`
- **Payload**: GeoJSON file.
- **Supported Layers**: `population`, `road_networks`, `competitors`, `environmental_risk`.

### 2. Scoring a Site
- **Endpoint**: `GET /analysis/score?lat={lat}&lng={lng}&radius=1000`
- **Response**: 0-100 score + detailed breakdown of factors.

### 3. Hotspot Analysis
- **Endpoint**: `GET /analysis/clusters?min_score=75`
- **Response**: List of geographic clusters (hotspots) for high-scoring sites.

### 4. Heatmap Generation
- **Endpoint**: `GET /analysis/heatmap?resolution=9`
- **Response**: H3 index cells with aggregated scores for frontend mapping.

### 5. Accessibility (Isochrone)
- **Endpoint**: `GET /analysis/isochrone?lat={lat}&lng={lng}&minutes=15`
- **Response**: GeoJSON polygon representing 15-minute reachable area.
