import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import useStore from '../store/useStore';

const THEME_STYLES = {
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  satellite: {
    version: 8,
    sources: {
      'esri-satellite': {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        attribution: '&copy; ESRI World Imagery'
      }
    },
    layers: [
      {
        id: 'esri-satellite-layer',
        type: 'raster',
        source: 'esri-satellite',
        minzoom: 0,
        maxzoom: 22
      }
    ]
  }
};

export const useMapInstance = (containerRef) => {
  const mapRef = useRef(null);
  const { setMapCenter, setMapZoom, setSelectedLocation, mapTheme } = useStore();

  // Initial map setup
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: THEME_STYLES[mapTheme] || THEME_STYLES.dark,
      center: [72.5714, 23.0225],
      zoom: 13,
      pitch: 45,
      antialias: true
    });

    map.on('move', () => {
      const { lng, lat } = map.getCenter();
      setMapCenter([lng, lat]);
      setMapZoom(map.getZoom());
    });

    map.on('click', (e) => {
      const { lng, lat } = e.lngLat;
      setSelectedLocation({ lat, lng });
    });

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [containerRef]);

  // Theme switching
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setStyle(THEME_STYLES[mapTheme] || THEME_STYLES.dark);
    }
  }, [mapTheme]);

  return mapRef;
};
