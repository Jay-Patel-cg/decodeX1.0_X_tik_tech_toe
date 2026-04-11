import React, { useRef } from 'react';
import { useMapInstance } from '../../hooks/useMapInstance';
import { useLocationScore } from '../../hooks/useLocationScore';
import useStore from '../../store/useStore';
import FloatingControls from './FloatingControls';
import MapLayers from './MapLayers';
import Loader from '../Loader/Loader';
import FloatingActionPanel from '../Controls/FloatingActionPanel';

const MapContainer = ({ currentMode, onModeChange }) => {
  const containerRef = useRef(null);
  const mapRef = useMapInstance(containerRef);
  const { isLoading } = useStore();
  
  // Hook to handle scoring when selectedLocation changes
  useLocationScore();

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-background">
      {/* The Map */}
      <div 
        ref={containerRef} 
        className="absolute inset-0 w-full h-full" 
        style={{ filter: isLoading ? 'grayscale(0.5) blur(1px)' : 'none' }}
      />
      
      {/* Floating Controls (Top Right) */}
      <div className="absolute top-24 right-6 z-20">
        <FloatingControls map={mapRef.current} />
      </div>

      {/* Floating Action Panel (Bottom Center) */}
      <FloatingActionPanel 
        currentMode={currentMode} 
        onModeChange={onModeChange} 
      />

      {/* Invisible Map Layers Component (Logic only) */}
      <MapLayers map={mapRef.current} />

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
