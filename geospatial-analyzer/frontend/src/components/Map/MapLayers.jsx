import React, { useEffect } from 'react';
import useStore from '../../store/useStore';
import HeatmapLayer from '../HeatmapLayer/HeatmapLayer';
import ClusterLayer from '../ClusterLayer/ClusterLayer';

const MapLayers = ({ map }) => {
  const { isochroneData, activeLayers, mapTheme } = useStore();

  useEffect(() => {
    if (!map || !map.isStyleLoaded()) return;

    // Handle Isochrones
    const updateIsochrones = () => {
      const sourceId = 'isochrone-source';
      const layerId = 'isochrone-layer';
      const outlineId = 'isochrone-outline';

      if (isochroneData && activeLayers.isochrones) {
        const features = isochroneData.map(zone => ({
          ...zone.isochrone,
          properties: { minutes: zone.minutes }
        }));

        const geojson = {
          type: 'FeatureCollection',
          features: features
        };

        if (map.getSource(sourceId)) {
          map.getSource(sourceId).setData(geojson);
        } else {
          map.addSource(sourceId, { type: 'geojson', data: geojson });
          
          map.addLayer({
            id: layerId,
            type: 'fill',
            source: sourceId,
            paint: {
              'fill-color': [
                'interpolate', ['linear'], ['get', 'minutes'],
                10, '#10B981',
                20, '#7C3AED',
                30, '#F59E0B'
              ],
              'fill-opacity': 0.3
            }
          });

          map.addLayer({
            id: outlineId,
            type: 'line',
            source: sourceId,
            paint: {
              'line-color': '#fff',
              'line-width': 1,
              'line-opacity': 0.5
            }
          });
        }
      } else {
        if (map.getLayer(layerId)) map.removeLayer(layerId);
        if (map.getLayer(outlineId)) map.removeLayer(outlineId);
        if (map.getSource(sourceId)) map.removeSource(sourceId);
      }
    };

    updateIsochrones();

  }, [map, isochroneData, activeLayers.isochrones, mapTheme]);

  return (
    <>
      <HeatmapLayer map={map} active={activeLayers.heatmap} />
      <ClusterLayer map={map} active={activeLayers.clusters} />
    </>
  );
};

export default MapLayers;

