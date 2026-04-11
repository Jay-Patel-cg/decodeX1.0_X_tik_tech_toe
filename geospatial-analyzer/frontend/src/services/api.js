import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const siteApi = {
  getScore: (lat, lng, radius = 1000) => 
    apiClient.post('/analysis/score', { lat, lng, radius_meters: radius }),
  
  getIsochrones: (lat, lng, minutes = 15) => 
    apiClient.post('/analysis/isochrone', { lat, lng, minutes: minutes }),
  
  getClusters: (minScore = 75) => 
    apiClient.get('/analysis/clusters', { params: { min_score: minScore } }),
  
  getHeatmap: (bbox, resolution = 9) => 
    apiClient.get('/analysis/heatmap', { params: { ...bbox, resolution } }),
  
  getRecommendations: (lat, lng) => 
    apiClient.get('/analysis/recommend', { params: { lat, lng } }),
  
  getConstraints: (lat, lng) => 
    apiClient.get('/analysis/constraints', { params: { lat, lng } }),
  
  getInventory: () => 
    apiClient.get('/analysis/inventory'),
};

export default siteApi;
