import numpy as np
from sklearn.cluster import DBSCAN
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from shapely.geometry import Point, mapping
from models.spatial import SiteScore
from utils.config import settings

class ClusteringService:
    @staticmethod
    async def get_hotspot_geojson(db: AsyncSession, min_score: float = 70.0):
        """
        Identify high-potential site clusters and return as GeoJSON FeatureCollection.
        """
        stmt = select(SiteScore.lat, SiteScore.lng, SiteScore.score).where(
            SiteScore.score >= min_score
        )
        result = await db.execute(stmt)
        data = result.all()
        
        if not data:
            return {"type": "FeatureCollection", "features": []}

        # [lng, lat] for GeoJSON standard
        X = np.array([[row[1], row[0]] for row in data]) 
        
        # DBSCAN clustering
        clustering = DBSCAN(
            eps=settings.DBSCAN_EPS, 
            min_samples=settings.DBSCAN_MIN_SAMPLES
        ).fit(X)

        labels = clustering.labels_
        features = []

        # Group by cluster to find centroids
        for label in set(labels):
            if label == -1: continue # Noise
            
            cluster_points = X[labels == label]
            centroid = cluster_points.mean(axis=0)
            avg_score = np.mean([data[i][2] for i, l in enumerate(labels) if l == label])

            features.append({
                "type": "Feature",
                "properties": {
                    "cluster_id": int(label),
                    "size": len(cluster_points),
                    "avg_score": round(float(avg_score), 2),
                    "type": "hotspot"
                },
                "geometry": mapping(Point(centroid[0], centroid[1]))
            })

        return {
            "type": "FeatureCollection",
            "features": features
        }
