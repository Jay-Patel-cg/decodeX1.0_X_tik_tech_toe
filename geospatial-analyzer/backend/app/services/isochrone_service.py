import asyncio
from app.integrations.routing_api import routing_api_client
from app.integrations.population_api import population_api_client

class IsochroneService:
    async def get_multi_zone_analysis(self, lat: float, lng: float):
        """
        Generates 10, 20, and 30 minute travel zones and calculates population.
        """
        zones = [10, 20, 30]
        tasks = [routing_api_client.get_isochrone(lat, lng, m) for m in zones]
        isochrones = await asyncio.gather(*tasks)
        
        analysis = []
        for i, minutes in enumerate(zones):
            # In a real system, we'd use the polygon to sum population from a raster/db
            # Here we simulate with a population scaling factor based on area (minutes^2)
            pop = await population_api_client.get_population_density(lat, lng)
            estimated_pop = int(pop * (minutes / 5) ** 2)
            
            analysis.append({
                "minutes": minutes,
                "isochrone": isochrones[i],
                "estimated_population": estimated_pop
            })
            
        return analysis

isochrone_service = IsochroneService()
