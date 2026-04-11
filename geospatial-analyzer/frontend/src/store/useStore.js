import { create } from 'zustand';

const useStore = create((set) => ({
  // Map State
  mapCenter: [72.5714, 23.0225],
  mapZoom: 13,
  selectedLocation: null,
  mapTheme: 'dark', // 'dark', 'light', 'satellite'
  activeLayers: {
    heatmap: false,
    clusters: false,
    isochrones: false,
    environment: false
  },
  
  // Analysis State
  currentScoreData: null,
  isochroneData: null,
  recommendations: [],
  comparisonList: [],
  isLoading: false,
  error: null,

  // Actions
  setMapCenter: (center) => set({ mapCenter: center }),
  setMapZoom: (zoom) => set({ mapZoom: zoom }),
  setSelectedLocation: (location) => set({ selectedLocation: location }),
  
  toggleLayer: (layer) => set((state) => ({
    activeLayers: { ...state.activeLayers, [layer]: !state.activeLayers[layer] }
  })),

  setScoreData: (data) => set({ currentScoreData: data }),
  setIsochroneData: (data) => set({ isochroneData: data }),
  setRecommendations: (data) => set({ recommendations: data }),
  setLoading: (loading) => set({ isLoading: loading }),
  
  addToComparison: (location) => set((state) => ({
    comparisonList: [...state.comparisonList, location]
  })),
  clearComparison: () => set({ comparisonList: [] }),
  
  setError: (error) => set({ error: error })
}));

export default useStore;
