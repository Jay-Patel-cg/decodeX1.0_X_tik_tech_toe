import { useEffect, useRef } from 'react';
import L from 'leaflet';

const MapThemeSwitcher = ({ map, mapTheme, showLabels }) => {
  const baseLayerRef = useRef(null);
  const labelLayerRef = useRef(null);

  const themes = {
    day: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenStreetMap'
    },
    night: {
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      urlNoLabels: 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png',
      labelsUrl: 'https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png',
      attribution: '&copy; CARTO'
    },
    satellite: {
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenTopoMap'
    }
  };

  useEffect(() => {
    if (!map) return;

    // Clean up
    if (baseLayerRef.current) map.removeLayer(baseLayerRef.current);
    if (labelLayerRef.current) map.removeLayer(labelLayerRef.current);

    const theme = themes[mapTheme] || themes.night;
    
    // Choose URL based on labels toggle (where supported)
    // For night mode, we can perfectly toggle labels. 
    // For others, we use the combined layer as no easy alternative exists for these specific URLs.
    let baseUrl = theme.url;
    if (!showLabels && theme.urlNoLabels) {
      baseUrl = theme.urlNoLabels;
    }

    baseLayerRef.current = L.tileLayer(baseUrl, {
      attribution: theme.attribution,
    }).addTo(map);

    baseLayerRef.current.bringToBack();

    // Add separate labels layer if needed (and available)
    if (showLabels && theme.labelsUrl && baseUrl === theme.urlNoLabels) {
      labelLayerRef.current = L.tileLayer(theme.labelsUrl, {
        zIndex: 1000
      }).addTo(map);
    }

    return () => {
      if (baseLayerRef.current) map.removeLayer(baseLayerRef.current);
      if (labelLayerRef.current) map.removeLayer(labelLayerRef.current);
    };
  }, [map, mapTheme, showLabels]);

  return null;
};

export default MapThemeSwitcher;

