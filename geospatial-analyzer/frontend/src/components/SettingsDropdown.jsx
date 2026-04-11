import React from 'react';
import { motion } from 'framer-motion';
import { 
  Moon, 
  Sun, 
  Map as MapIcon, 
  Type, 
  Flame, 
  RotateCcw,
  X 
} from 'lucide-react';
import useStore from '../store/useStore';

const SettingsDropdown = ({ isOpen, onClose, mapTheme, setMapTheme, showLabels, setShowLabels }) => {
  const { setMapCenter, setMapZoom, activeLayers, toggleLayer } = useStore();

  const showHeatmap = activeLayers.heatmap;
  const setShowHeatmap = () => toggleLayer('heatmap');

  const themes = [
    { id: 'day', label: 'Day', icon: Sun },
    { id: 'night', label: 'Night', icon: Moon },
    { id: 'satellite', label: 'Satellite', icon: MapIcon },
  ];

  const handleReset = () => {
    // Reset to initial center/zoom
    setMapCenter([72.5714, 23.0225]);
    setMapZoom(13);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute top-full right-0 mt-4 w-72 glass rounded-2xl shadow-2xl overflow-hidden z-[100] border border-white/10"
    >
      <div className="p-5 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            Settings
          </h3>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-lg text-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Theme Section */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-muted uppercase tracking-wider">Map Theme</p>
          <div className="grid grid-cols-1 gap-2">
            {themes.map((theme) => (
              <label 
                key={theme.id}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  mapTheme === theme.id 
                    ? 'bg-primary/20 border border-primary/30 text-primary' 
                    : 'bg-white/5 border border-transparent text-muted hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <theme.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{theme.label}</span>
                </div>
                <input 
                  type="radio" 
                  name="mapTheme" 
                  className="hidden" 
                  checked={mapTheme === theme.id}
                  onChange={() => setMapTheme(theme.id)}
                />
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  mapTheme === theme.id ? 'border-primary' : 'border-muted'
                }`}>
                  {mapTheme === theme.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-muted uppercase tracking-wider">Map Overlays</p>
          <div className="space-y-2">
            <button 
              onClick={() => setShowLabels(!showLabels)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Type className={`w-4 h-4 transition-colors ${showLabels ? 'text-primary' : 'text-muted'}`} />
                <span className={`text-sm font-medium ${showLabels ? 'text-white' : 'text-muted'}`}>Toggle Labels</span>
              </div>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${showLabels ? 'bg-primary' : 'bg-white/10'}`}>
                <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${showLabels ? 'left-6' : 'left-1'}`} />
              </div>
            </button>

            <button 
              onClick={() => setShowHeatmap(!showHeatmap)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Flame className={`w-4 h-4 transition-colors ${showHeatmap ? 'text-primary' : 'text-muted'}`} />
                <span className={`text-sm font-medium ${showHeatmap ? 'text-white' : 'text-muted'}`}>Toggle Heatmap</span>
              </div>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${showHeatmap ? 'bg-primary' : 'bg-white/10'}`}>
                <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${showHeatmap ? 'left-6' : 'left-1'}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Reset */}
        <button 
          onClick={handleReset}
          className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors border border-red-500/20 mt-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm font-bold">Reset Map</span>
        </button>
      </div>
    </motion.div>
  );
};

export default SettingsDropdown;
