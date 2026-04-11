import React from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  Map as MapIcon, 
  Activity, 
  Trees, 
  Ghost,
  CheckCircle2
} from 'lucide-react';
import useStore from '../../store/useStore';

const layers = [
  { id: 'heatmap', label: 'Population Heatmap', icon: MapIcon, color: 'text-primary' },
  { id: 'clusters', label: 'Competitor Clusters', icon: Ghost, color: 'text-accent' },
  { id: 'isochrones', label: 'Travel Time Zones', icon: Activity, color: 'text-secondary' },
  { id: 'environment', label: 'Environmental Risk', icon: Trees, color: 'text-orange-500' },
];

const LayerPanel = ({ onClose }) => {
  const { activeLayers, toggleLayer } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="absolute top-20 left-1/2 -translate-x-1/2 w-80 glass rounded-3xl p-6 shadow-2xl overflow-hidden border border-white/10"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white">Analysis Layers</h3>
          <p className="text-xs text-muted">Toggle geospatial visualizations</p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-white/5 rounded-full text-muted transition-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        {layers.map((layer) => (
          <button
            key={layer.id}
            onClick={() => toggleLayer(layer.id)}
            className={`w-full flex items-center justify-between p-4 rounded-2xl transition-300 border ${
              activeLayers[layer.id] 
                ? 'bg-primary/10 border-primary/30' 
                : 'bg-white/5 border-transparent hover:border-white/10 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-2.5 rounded-xl bg-background shadow-inner ${layer.id === 'environment' ? 'text-orange-500' : layer.color}`}>
                <layer.icon className="w-5 h-5" />
              </div>
              <span className={`text-sm font-semibold transition-200 ${activeLayers[layer.id] ? 'text-white' : 'text-muted'}`}>
                {layer.label}
              </span>
            </div>
            {activeLayers[layer.id] && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
              </motion.div>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
        <button className="flex-1 py-3 glass rounded-xl text-xs font-bold text-muted hover:text-white transition-200">
          Reset All
        </button>
        <button className="flex-1 py-3 bg-primary/20 rounded-xl text-xs font-bold text-primary hover:bg-primary/30 transition-200">
          Save Preset
        </button>
      </div>
    </motion.div>
  );
};

export default LayerPanel;
