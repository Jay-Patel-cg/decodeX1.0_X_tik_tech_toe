import React, { useEffect } from 'react';
import useStore from '../../store/useStore';

const HeatmapLayer = ({ map, active }) => {
  const { mapTheme } = useStore();
  useEffect(() => {
    if (!map) return;

    const sourceId = 'population-heatmap-source';
    const layerId = 'population-heatmap-layer';

    if (active) {
      if (!map.getSource(sourceId)) {
        // Simplified simulated heatmap data for the demo
        const center = map.getCenter();
        const geojson = {
          type: 'FeatureCollection',
          features: Array.from({ length: 50 }, (_, i) => ({
            type: 'Feature',
            properties: { intensity: Math.random() * 100 },
            geometry: {
              type: 'Point',
              coordinates: [
                center.lng + (Math.random() - 0.5) * 0.1,
                center.lat + (Math.random() - 0.5) * 0.1
              ]
            }
          }))
        };

        map.addSource(sourceId, { type: 'geojson', data: geojson });
        
        map.addLayer({
          id: layerId,
          type: 'heatmap',
          source: sourceId,
          maxzoom: 15,
          paint: {
            'heatmap-weight': ['interpolate', ['linear'], ['get', 'intensity'], 0, 0, 100, 1],
            'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 1, 15, 3],
            'heatmap-color': [
              'interpolate', ['linear'], ['heatmap-density'],
              0, 'rgba(124, 58, 237, 0)',
              0.2, '#7C3AED',
              0.4, '#8b5cf6',
              0.6, '#10B981',
              0.8, '#F59E0B',
              1, '#fbbf24'
            ],
            'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 2, 15, 20],
            'heatmap-opacity': 0.6
          }
        });
      }
    } else {
      if (map.getLayer(layerId)) map.removeLayer(layerId);
      if (map.getSource(sourceId)) map.removeSource(sourceId);
    }
  }, [map, active, mapTheme]);

  return null;
};

export default HeatmapLayer;
