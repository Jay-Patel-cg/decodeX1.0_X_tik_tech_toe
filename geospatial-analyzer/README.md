<div align="center">

<br/>

# 🗺️ GeoReady AI
### *AI-Powered Geospatial Site Readiness Analyzer*

<br/>

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostGIS](https://img.shields.io/badge/PostGIS-15--3.3-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://postgis.net/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/compose/)
[![MapLibre](https://img.shields.io/badge/MapLibre_GL-5.x-396CB2?style=for-the-badge&logo=maplibre&logoColor=white)](https://maplibre.org/)

<br/>

> **Built for DecodeX 1.0 Hackathon** — A full-stack location intelligence platform that combines spatial AI, real-time map visualization, and multi-factor site scoring to help businesses find their optimal location.

<br/>

</div>

---

## 📌 Table of Contents

- [✨ What is GeoReady AI?](#-what-is-geoready-ai)
- [🚀 Key Features](#-key-features)
- [🏗️ System Architecture](#️-system-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Project Structure](#-project-structure)
- [⚡ Quick Start](#-quick-start)
  - [Docker (Recommended)](#-docker-recommended)
  - [Manual Local Setup](#-manual-local-setup)
- [🌐 API Reference](#-api-reference)
- [🎨 Frontend Guide](#-frontend-guide)
- [⚙️ Environment Variables](#️-environment-variables)
- [🧠 How the AI Scoring Works](#-how-the-ai-scoring-works)
- [🤝 Team](#-team)

---

## ✨ What is GeoReady AI?

**GeoReady AI** is a full-stack location intelligence platform that answers one critical business question:

> *"Is this location ready for my business — and if not, where should I go?"*

It ingests geospatial datasets (population density, road networks, competitor positions, environmental risk zones) and runs a multi-factor AI scoring engine on top of a PostGIS spatial database. Results are streamed live to a premium, immersive dark-mode map dashboard — giving analysts an instant visual intelligence layer over any city.

---

## 🚀 Key Features

| Feature | Description |
|---|---|
| 🧮 **AI Site Scoring** | Multi-factor 0–100 score per coordinate using weighted spatial logic (population, roads, competitors, environment) |
| 📍 **Point Inspection** | Click anywhere on the map → instant AI score breakdown with isochrone overlay |
| 🔥 **H3 Heatmaps** | Uber's hexagonal spatial indexing for city-wide density visualization at any zoom |
| 🔵 **DBSCAN Clustering** | Machine learning hotspot detection — finds clusters of high-potential sites automatically |
| 🚗 **Isochrone Analysis** | OSRM-powered drive-time reachability polygons (10, 20, 30 min) overlaid on the live map |
| 🗂️ **Layer Control** | Toggle Population, Competitor, Environmental Risk, and Isochrone layers independently |
| 🌗 **3 Map Themes** | Dark (CartoGL), Light (Positron), and Satellite (ESRI) — switchable live with smooth transitions |
| 📊 **Score Panel** | Glassmorphism floating panel displaying score breakdown, summary, and comparison tools |
| 🐳 **Docker Ready** | One-command full-stack deployment using Docker Compose with PostGIS + FastAPI |
| 📝 **Auto API Docs** | Self-documenting REST API via FastAPI Swagger UI and Redoc |

---

## 🏗️ System Architecture

```
┌────────────────────────────────────────────────────────────┐
│                     GeoReady AI Platform                   │
│                                                            │
│  ┌─────────────────────┐      ┌────────────────────────┐  │
│  │   React Frontend    │◄────►│   FastAPI Backend       │  │
│  │   (Vite + MapLibre) │      │   (Python + GeoStack)  │  │
│  │                     │      │                        │  │
│  │  • MapLibre GL Map  │      │  • Site Scoring API    │  │
│  │  • Zustand State    │      │  • DBSCAN Clustering   │  │
│  │  • Framer Motion    │      │  • H3 Heatmap Engine   │  │
│  │  • Layer Panels     │      │  • OSRM Isochrones     │  │
│  └─────────────────────┘      └──────────┬─────────────┘  │
│                                          │                 │
│                               ┌──────────▼─────────────┐  │
│                               │   PostGIS Database      │  │
│                               │   (PostgreSQL 15)       │  │
│                               │                         │  │
│                               │  • Spatial Indexes      │  │
│                               │  • GeoJSON Layers       │  │
│                               │  • H3 Cell Storage      │  │
│                               └─────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
```

**Data Flow:**
1. User clicks on the map → `(lat, lng)` sent to backend
2. FastAPI queries PostGIS for nearby population, roads, competitors, risk zones
3. Scoring engine computes weighted multi-factor score
4. OSRM fetches driving reachability polygon (isochrone)
5. Results returned as JSON → Frontend renders score panel + map overlays in real time

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 18.3 | Component-based UI framework |
| Vite | 5.4 | Lightning-fast dev server & bundler |
| MapLibre GL JS | 5.x | Open-source WebGL map rendering |
| Zustand | 5.0 | Lightweight global state management |
| Framer Motion | 11.x | Fluid animations & layout transitions |
| Tailwind CSS | 3.4 | Utility-first styling |
| Lucide React | 0.400 | Consistent icon set |
| Axios | 1.15 | HTTP client with interceptors |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| FastAPI | Latest | Async REST API framework |
| SQLAlchemy | 2.0+ | Async ORM with PostGIS support |
| GeoAlchemy2 | Latest | Spatial types for SQLAlchemy |
| GeoPandas | Latest | Geospatial data manipulation |
| Shapely | Latest | Geometric operations |
| H3 (Uber) | Latest | Hexagonal spatial indexing |
| Scikit-Learn | Latest | DBSCAN ML clustering |
| HTTPX | Latest | Async HTTP for OSRM calls |

### Infrastructure
| Technology | Purpose |
|---|---|
| PostgreSQL 15 + PostGIS 3.3 | Spatial database with geometry types & indexes |
| OSRM | Open-source routing engine for isochrone analysis |
| Docker + Docker Compose | Containerized full-stack deployment |

---

## 📂 Project Structure

```
geospatial-analyzer/
│
├── 📄 main.py                  # FastAPI app entry point, middleware, router setup
├── 📄 requirements.txt         # Python dependencies
├── 📄 docker-compose.yml       # PostGIS + API orchestration
├── 📄 Dockerfile               # API container definition
├── 📄 .env.example             # Environment variable template
│
├── 📁 api/                     # API route handlers
│   ├── ingestion.py            # GeoJSON data upload endpoints
│   └── analysis.py             # Scoring, heatmap, cluster, isochrone endpoints
│
├── 📁 backend/                 # Core business logic
│   └── app/                    # Service implementations
│
├── 📁 db/                      # Database layer
│   └── database.py             # Async SQLAlchemy engine & session factory
│
├── 📁 models/                  # SQLAlchemy ORM models (PostGIS geometry fields)
│
├── 📁 services/                # Domain services (scoring engine, clustering, H3)
│
├── 📁 utils/                   # Config, helpers
│   └── config.py               # Pydantic settings (reads from .env)
│
└── 📁 frontend/                # React application
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── src/
        ├── main.jsx            # React entry, mounts App
        ├── App.jsx             # Root component
        ├── index.css           # Tailwind base + custom design tokens
        │
        ├── 📁 pages/
        │   └── Dashboard.jsx   # Main single-page layout
        │
        ├── 📁 components/
        │   ├── Navbar/         # Glassmorphism top nav with panel dropdowns
        │   ├── Map/            # MapContainer, MapLayers, FloatingControls, LayerPanel
        │   ├── Controls/       # FloatingActionPanel (Inspect / Analyze mode)
        │   ├── ScorePanel/     # Score breakdown floating card
        │   ├── ComparisonPanel/# Side-by-side location comparison
        │   ├── HeatmapLayer/   # H3 heatmap WebGL layer
        │   ├── ClusterLayer/   # DBSCAN cluster markers
        │   ├── RecommendationsView/
        │   └── Loader/         # Loading spinner overlay
        │
        ├── 📁 hooks/
        │   ├── useMapInstance.js    # MapLibre GL lifecycle, theme switching
        │   └── useLocationScore.js  # Score + isochrone fetch on click
        │
        ├── 📁 services/
        │   └── api.js          # Axios client, all API methods
        │
        └── 📁 store/
            └── useStore.js     # Zustand global state (map, score, layers)
```

---

## ⚡ Quick Start

### 🐳 Docker (Recommended)

> Prerequisites: [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

```bash
# 1. Clone the repository
git clone https://github.com/your-org/geospatial-analyzer.git
cd geospatial-analyzer

# 2. Copy environment config
cp .env.example .env

# 3. Build and launch (PostGIS + FastAPI API)
docker-compose up --build
```

| Service | URL |
|---|---|
| 🌐 REST API | http://localhost:8000 |
| 📖 Swagger Docs | http://localhost:8000/docs |
| 📘 Redoc | http://localhost:8000/redoc |

Then start the frontend separately:

```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

---

### 💻 Manual Local Setup

#### Backend

**Requirements:** Python 3.10+, PostgreSQL with PostGIS, GDAL/GEOS system libraries.

```bash
# Install system dependencies (Ubuntu/Debian)
sudo apt install gdal-bin libgdal-dev libgeos-dev

# Install Python packages
pip install -r requirements.txt

# Configure your environment
cp .env.example .env
# Edit .env → set DATABASE_URL to your local PostGIS instance

# Enable PostGIS extension (run once in psql)
# CREATE EXTENSION IF NOT EXISTS postgis;

# Start the API
uvicorn main:app --reload --port 8000
```

#### Frontend

**Requirements:** Node.js 18+

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
# → Open http://localhost:3000
```

> **Note:** The frontend proxies API requests to `http://localhost:8000/api/v1` by default.  
> To override, set `VITE_API_URL=your_backend_url` in `frontend/.env`.

---

## 🌐 API Reference

All endpoints are prefixed with `/api/v1`.

### 📥 Data Ingestion

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/ingestion/upload?layer_name={name}` | Upload GeoJSON layer |

**Supported layer names:** `population`, `road_networks`, `competitors`, `environmental_risk`

```bash
curl -X POST "http://localhost:8000/api/v1/ingestion/upload?layer_name=population" \
  -F "file=@population.geojson"
```

---

### 📊 Analysis Endpoints

#### 1. Site Readiness Score
```
POST /analysis/score
```
```json
{
  "lat": 23.0225,
  "lng": 72.5714,
  "radius_meters": 1000
}
```
**Response:** 0–100 score with weighted factor breakdown.

---

#### 2. Isochrone (Drive-Time Polygon)
```
POST /analysis/isochrone
```
```json
{
  "lat": 23.0225,
  "lng": 72.5714,
  "minutes": 15
}
```
**Response:** GeoJSON polygon of the reachable area within N minutes driving.

---

#### 3. Hotspot Clusters
```
GET /analysis/clusters?min_score=75
```
**Response:** List of high-scoring geographic clusters identified by DBSCAN.

---

#### 4. H3 Heatmap Grid
```
GET /analysis/heatmap?resolution=9
```
**Response:** H3 hexagonal cells with aggregated scores for map visualization.

---

#### 5. AI Recommendations
```
GET /analysis/recommend?lat={lat}&lng={lng}
```
**Response:** Top recommended alternative sites ranked by composite score.

---

## 🎨 Frontend Guide

### Map Interaction

| Action | Result |
|---|---|
| **Click (Inspect Mode)** | Fetches AI score + renders isochrone polygon for that point |
| **Analyze Area mode** | Draw a bounding box to analyze a whole zone |
| **Layers dropdown** | Toggle Heatmap, Clusters, Isochrones, Environmental overlay on/off |
| **Theme buttons (right panel)** | Switch between Dark 🌙, Light ☀️, Satellite 🛰️ basemaps |
| **Zoom +/−** | Smooth MapLibre GL zoom controls |
| **Reset heading** | Snaps map back to North at 0° pitch |

### Design System

The UI uses a custom dark design system defined in `src/index.css`:

| Token | Value | Usage |
|---|---|---|
| `--primary` | `#7C3AED` (violet) | Buttons, active states, accents |
| `--secondary` | `#10B981` (emerald) | Success indicators, layer badges |
| `--accent` | `#F59E0B` (amber) | Warnings, hot zones |
| `--background` | `#0B0F19` (deep navy) | Page background |
| `--surface` | `#1F2937` (dark slate) | Cards, panels |
| `.glass` | `backdrop-blur(12px)` | Navbar, floating panels |

---

## ⚙️ Environment Variables

Copy `.env.example` → `.env` and configure:

```env
# PostgreSQL + PostGIS connection string
DATABASE_URL=postgresql+asyncpg://postgres:password@localhost:5432/geospatial_db

# OSRM routing engine (use public endpoint or self-host)
OSRM_BASE_URL=http://router.project-osrm.org/isochrone/v1/driving

# H3 hexagonal grid resolution (7=city, 9=neighbourhood, 11=block)
H3_RESOLUTION=9

# DBSCAN clustering sensitivity
DBSCAN_EPS=0.005
DBSCAN_MIN_SAMPLES=3

# Default analysis radius in meters
DEFAULT_RADIUS_METERS=1000.0
```

---

## 🧠 How the AI Scoring Works

The site scoring engine computes a **composite 0–100 readiness score** using weighted spatial factors:

```
Score = Σ (Factor_i × Weight_i)
```

| Factor | Weight | Description |
|---|---|---|
| 👥 Population Density | ~35% | Population count within radius from PostGIS query |
| 🛣️ Road Accessibility | ~25% | Proximity and count of road segments |
| 🏪 Competitor Proximity | ~20% | Distance to nearest competitors (penalized if too close) |
| 🌿 Environmental Risk | ~20% | Flood zones, hazard regions (penalized if inside) |

All spatial operations run directly in **PostGIS** using optimized geometric indexes (`ST_DWithin`, `ST_Intersects`, `ST_Buffer`) for sub-second query performance.

Clustering uses **scikit-learn DBSCAN** on a matrix of scored points, identifying dense regions of high-scoring locations as business hotspots. The **H3 hexagonal grid** at resolution 9 (~150m cells) enables smooth, performant heatmap rendering across the full city at any zoom level.

---

## 🤝 Team

> Built with ❤️ during **DecodeX 1.0 Hackathon**

| Role | Responsibility |
|---|---|
| 🗺️ Geospatial Backend | FastAPI, PostGIS, Scoring Engine, H3, DBSCAN |
| 🎨 Frontend / Map UI | React, MapLibre GL, Zustand, Framer Motion |
| 🐳 DevOps / Infra | Docker Compose, PostGIS setup, API design |

---

## 📄 License

This project was created for hackathon purposes. All hackathon participants retain rights to their contributions.

---

<div align="center">

**GeoReady AI** — *Location Intelligence, Redefined.*

<br/>

⭐ If this project impressed you, give it a star!

</div>
