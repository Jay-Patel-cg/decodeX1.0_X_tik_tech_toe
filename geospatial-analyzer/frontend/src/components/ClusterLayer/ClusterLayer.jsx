import React, { useEffect } from 'react';
import useStore from '../../store/useStore';

const ClusterLayer = ({ map, active }) => {
  const { mapTheme } = useStore();

  useEffect(() => {
    if (!map) return;

    const sourceId = 'competitor-cluster-source';
    const clusterLayerId = 'clusters';
    const countLayerId = 'cluster-count';
    const unclusteredLayerId = 'unclustered-point';

    if (active) {
      if (!map.getSource(sourceId)) {
        const center = map.getCenter();
        const geojson = {
          type: 'FeatureCollection',
          features: Array.from({ length: 100 }, (_, i) => ({
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [
                center.lng + (Math.random() - 0.5) * 0.1,
                center.lat + (Math.random() - 0.5) * 0.1
              ]
            }
          }))
        };

        map.addSource(sourceId, {
          type: 'geojson',
          data: geojson,
          cluster: true,
          clusterMaxZoom: 14,
          clusterRadius: 50
        });

        map.addLayer({
          id: clusterLayerId,
          type: 'circle',
          source: sourceId,
          filter: ['has', 'point_count'],
          paint: {
            'circle-color': [
              'step', 
              ['get', 'point_count'], 
              '#7C3AED', 10,  // Purple
              '#F59E0B', 30,  // Amber
              '#10B981'       // Emerald
            ],
            'circle-radius': ['step', ['get', 'point_count'], 20, 10, 30, 30, 40],
            'circle-opacity': 0.8
          }
        });

        map.addLayer({
          id: countLayerId,
          type: 'symbol',
          source: sourceId,
          filter: ['has', 'point_count'],
          layout: {
            'text-field': '{point_count_abbreviated}',
            'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
            'text-size': 12
          },
          paint: {
            'text-color': '#fff'
          }
        });

        map.addLayer({
          id: unclusteredLayerId,
          type: 'circle',
          source: sourceId,
          filter: ['!', ['has', 'point_count']],
          paint: {
            'circle-color': '#7C3AED',
            'circle-radius': 6,
            'circle-stroke-width': 2,
            'circle-stroke-color': '#fff'
          }
        });
      }
    } else {
      [clusterLayerId, countLayerId, unclusteredLayerId].forEach(id => {
        if (map.getLayer(id)) map.removeLayer(id);
      });
      if (map.getSource(sourceId)) map.removeSource(sourceId);
    }
  }, [map, active, mapTheme]);

  return null;
};

export default ClusterLayer;
