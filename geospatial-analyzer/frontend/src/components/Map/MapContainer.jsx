import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLocationScore } from '../../hooks/useLocationScore';
import useStore from '../../store/useStore';
import FloatingControls from './FloatingControls';
import Loader from '../Loader/Loader';
import FloatingActionPanel from '../Controls/FloatingActionPanel';
import MapThemeSwitcher from '../MapThemeSwitcher';

const MapContainer = ({ currentMode, onModeChange, mapTheme, showLabels, showHeatmap }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const isochroneLayerRef = useRef(null);
  
  const { isLoading, setSelectedLocation, selectedLocation, isochroneData, setMapCenter, setMapZoom } = useStore();
  
  // Hook to handle analysis when selectedLocation changes
  useLocationScore();

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Initialize Leaflet Map
    const map = L.map(containerRef.current, {
      center: [23.0225, 72.5714],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
      fadeAnimation: true,
      zoomAnimation: true
    });

    // Sync store on move
    map.on('moveend', () => {
      const center = map.getCenter();
      setMapCenter([center.lng, center.lat]);
      setMapZoom(map.getZoom());
    });

    // Click Handler
    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      setSelectedLocation({ lat, lng });
    });

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Marker when selectedLocation changes
  useEffect(() => {
    if (!mapRef.current || !selectedLocation) return;

    if (markerRef.current) {
      markerRef.current.remove();
    }

    markerRef.current = L.circleMarker([selectedLocation.lat, selectedLocation.lng], {
      radius: 8,
      color: '#00f7ff',
      fillColor: '#00f7ff',
      fillOpacity: 0.6,
      weight: 2
    }).addTo(mapRef.current);

    mapRef.current.panTo([selectedLocation.lat, selectedLocation.lng]);
  }, [selectedLocation]);

  // Update Isochrones when isochroneData changes
  useEffect(() => {
    if (!mapRef.current) return;

    if (isochroneLayerRef.current) {
      isochroneLayerRef.current.remove();
    }

    if (isochroneData && isochroneData.length > 0) {
      const features = isochroneData.map(zone => ({
        ...zone.isochrone,
        properties: { minutes: zone.minutes }
      }));

      isochroneLayerRef.current = L.geoJSON({
        type: 'FeatureCollection',
        features: features
      }, {
        style: (feature) => ({
          fillColor: feature.properties.minutes <= 10 ? '#10B981' : 
                     feature.properties.minutes <= 20 ? '#7C3AED' : '#F59E0B',
          fillOpacity: 0.3,
          color: '#fff',
          weight: 1,
          opacity: 0.5
        })
      }).addTo(mapRef.current);
    }
  }, [isochroneData]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-background">
      {/* The Map Div */}
      <div 
        ref={containerRef} 
        className="absolute inset-0 w-full h-full z-0" 
        style={{ 
          filter: isLoading ? 'grayscale(0.5) blur(1px)' : 'none',
          backgroundColor: '#0f172a' 
        }}
      />
      
      {/* Theme Switcher Logic */}
      {mapRef.current && (
        <MapThemeSwitcher 
          map={mapRef.current} 
          mapTheme={mapTheme} 
          showLabels={showLabels} 
        />
      )}

      {/* Floating Controls (Top Right) */}
      <div className="absolute top-24 right-6 z-20">
        <FloatingControls map={mapRef.current} />
      </div>

      {/* Floating Action Panel (Bottom Center) */}
      <FloatingActionPanel 
        currentMode={currentMode} 
        onModeChange={onModeChange} 
      />

      {/* Overlay Loader */}
      {isLoading && (
        <div className="absolute inset-0 z-40 bg-background/20 backdrop-blur-sm flex items-center justify-center">
          <Loader />
        </div>
      )}
    </div>
  );
};

export default MapContainer;
