import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Crosshair, Map as MapIcon, Satellite, Sun, Moon } from 'lucide-react';
import useStore from '../../store/useStore';

const FloatingControls = ({ map }) => {
  const { setMapTheme, mapTheme } = useStore();

  const themes = [
    { id: 'dark', icon: Moon, label: 'Dark' },
    { id: 'light', icon: Sun, label: 'Light' },
    { id: 'satellite', icon: Satellite, label: 'Satellite' },
  ];

  const zoomIn = () => map?.zoomIn();
  const zoomOut = () => map?.zoomOut();
  const resetHeading = () => map?.resetNorthPitch();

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

      {/* Theme Switcher */}
      <div className="flex flex-col glass rounded-2xl shadow-2xl overflow-hidden">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => setMapTheme(theme.id)}
            className={`p-4 transition-300 group relative ${
              mapTheme === theme.id ? 'text-primary' : 'text-muted hover:text-white'
            }`}
          >
            <theme.icon className="w-5 h-5 group-hover:scale-110 transition-200" />
            {mapTheme === theme.id && (
              <motion.div 
                layoutId="activeTheme"
                className="absolute left-0 w-1 h-1/2 bg-primary rounded-r-full top-1/2 -translate-y-1/2"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FloatingControls;
