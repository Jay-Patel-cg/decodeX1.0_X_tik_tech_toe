class EnvironmentApi:
    async def get_risk_score(self, lat: float, lng: float):
        # Checks for flood, seismic, or other environmental risks
        # 0 = No risk, 1 = High risk
        return 0.1 # Low risk (mock)

environment_api_client = EnvironmentApi()
