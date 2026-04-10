import h3
from shapely.geometry import Polygon, mapping
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from geoalchemy2.functions import ST_Intersects, ST_MakeEnvelope
from models.spatial import SiteScore

class H3Service:
    @staticmethod
    def get_hex_from_latlng(lat: float, lng: float, res: int = 9) -> str:
        return h3.latlng_to_cell(lat, lng, res)

    @staticmethod
    async def aggregate_hex_scores_in_bbox(
        db: AsyncSession, 
        min_lat: float, min_lng: float, 
        max_lat: float, max_lng: float, 
        resolution: int = 9
    ):
        """
        Aggregates site scores into H3 hexagons within a spatial bounding box.
        """
        # Filter scores by the viewport (envelope)
        stmt = select(
            SiteScore.h3_index,
            func.avg(SiteScore.score).label("avg_score")
        ).where(
            ST_Intersects(
                SiteScore.geom,
                ST_MakeEnvelope(min_lng, min_lat, max_lng, max_lat, 4326)
            )
        ).group_by(SiteScore.h3_index)
        
        result = await db.execute(stmt)
        data = result.all()

        hex_cells = []
        for h3_idx, avg_score in data:
            coords = h3.cell_to_boundary(h3_idx)
            geojson_coords = [[(c[1], c[0]) for c in coords]]
            
            poly = {
                "type": "Polygon",
                "coordinates": geojson_coords
            }

            hex_cells.append({
                "h3_index": h3_idx,
                "avg_score": float(avg_score),
                "geometry": poly
            })
        
        return hex_cells
