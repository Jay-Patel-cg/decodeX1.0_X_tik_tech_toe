class PopulationApi:
    async def get_population_density(self, lat: float, lng: float, radius_km: float = 1.0):
        # In a real production system, this might fetch from WorldPop or a local TIF store
        # Here we return a mock density between 0-10000 persons/km2
        # Larger numbers in "simulated" urban centers
        return 4500.0 # persons per km2 (mock)

population_api_client = PopulationApi()
