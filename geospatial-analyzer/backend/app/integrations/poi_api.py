import httpx
from app.core.config import settings

class POIApi:
    def __init__(self):
        self.url = settings.OSM_OVERPASS_URL

    async def fetch_competitors(self, lat: float, lng: float, radius: float = 1000):
        # Overpass query for competitors (example: shops for retail)
        query = f"""
        [out:json];
        (
          node["shop"](around:{radius},{lat},{lng});
          way["shop"](around:{radius},{lat},{lng});
        );
        out count;
        """
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(self.url, data=query, timeout=10.0)
                if response.status_code == 200:
                    data = response.json()
                    return int(data.get("elements", [{}])[0].get("tags", {}).get("total", 0))
                return 0
            except Exception:
                return 0

poi_api_client = POIApi()
