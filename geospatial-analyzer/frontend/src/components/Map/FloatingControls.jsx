import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Crosshair } from 'lucide-react';
import useStore from '../../store/useStore';

const FloatingControls = ({ map }) => {
  const zoomIn = () => map?.zoomIn ? map.zoomIn() : map?.easeTo({ zoom: map.getZoom() + 1 });
  const zoomOut = () => map?.zoomOut ? map.zoomOut() : map?.easeTo({ zoom: map.getZoom() - 1 });
  const resetHeading = () => map?.resetNorthPitch ? map.resetNorthPitch() : map?.flyTo({ pitch: 0, bearing: 0 });

  return (
    <div className="flex flex-col gap-4">
      {/* Zoom Controls */}
      <div className="flex flex-col glass rounded-2xl overflow-hidden shadow-2xl">
        <button 
          onClick={zoomIn}
          className="p-4 hover:bg-white/10 text-white transition-200 border-b border-white/5 active:scale-90"
        >
          <Plus className="w-5 h-5" />
        </button>
        <button 
          onClick={zoomOut}
          className="p-4 hover:bg-white/10 text-white transition-200 active:scale-90"
        >
          <Minus className="w-5 h-5" />
        </button>
      </div>

      {/* Locate/Orientation */}
      <div className="glass rounded-2xl shadow-2xl overflow-hidden">
        <button 
          onClick={resetHeading}
          className="p-4 hover:bg-white/10 text-white transition-200 active:rotate-12"
        >
          <Crosshair className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};


export default FloatingControls;
