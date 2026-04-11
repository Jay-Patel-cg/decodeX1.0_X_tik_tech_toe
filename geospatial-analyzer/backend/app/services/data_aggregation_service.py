import asyncio
from app.integrations.poi_api import poi_api_client
from app.integrations.population_api import population_api_client
from app.integrations.routing_api import routing_api_client
from app.integrations.environment_api import environment_api_client

class DataAggregationService:
    async def aggregate_site_data(self, lat: float, lng: float):
        """
        Concurrently fetches all necessary data for a specific coordinate.
        """
        tasks = [
            population_api_client.get_population_density(lat, lng),
            poi_api_client.fetch_competitors(lat, lng),
            routing_api_client.get_distance_to_nearest_road(lat, lng),
            environment_api_client.get_risk_score(lat, lng)
        ]
        
        results = await asyncio.gather(*tasks)
        
        return {
            "population_density": results[0],
            "competitor_count": results[1],
            "road_distance": results[2],
            "environmental_risk": results[3]
        }

data_aggregation_service = DataAggregationService()
