import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000, // 10s timeout to prevent infinite loading
    headers: {
        'Content-Type': 'application/json',
    },
});

export const analysisService = {
    // Get score for a single point
    async getScore(lat, lng, radius = 1000) {
        const response = await api.post('/analysis/score', {
            lat,
            lng,
            radius_meters: radius,
            weights: {
                population: 0.4,
                road_access: 0.3,
                competitors: 0.2,
                risk: 0.1
            }
        });
        return response.data;
    },

    // Get H3 Heatmap for current viewport
    async getHeatmap(bounds) {
        const { _sw, _ne } = bounds;
        const response = await api.get('/analysis/heatmap', {
            params: {
                min_lat: _sw.lat,
                min_lng: _sw.lng,
                max_lat: _ne.lat,
                max_lng: _ne.lng,
                resolution: 9
            }
        });
        return response.data;
    },

    // Get accessibility isochrone
    async getIsochrone(lat, lng, minutes = 15) {
        const response = await api.get('/analysis/isochrone', {
            params: { lat, lng, minutes }
        });
        return response.data;
    },

    // Get data inventory stats
    async getStats() {
        const response = await api.get('/analysis/inventory');
        return response.data;
    }
};

export default api;
