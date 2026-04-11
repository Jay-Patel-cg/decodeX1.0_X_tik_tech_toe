import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Box, Trash2, Loader2 } from 'lucide-react';
import useStore from '../../store/useStore';

const FloatingActionPanel = ({ currentMode, onModeChange }) => {
  const { isLoading, clearComparison, comparisonList } = useStore();

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
      <div className="glass rounded-full px-2 py-2 flex items-center gap-2 shadow-2xl border border-white/10">
        
        {/* Selection Modes */}
        <div className="flex items-center gap-1 bg-background/50 rounded-full p-1 border border-white/5">
          <button
            onClick={() => onModeChange('pointer')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-300 ${
              currentMode === 'pointer' 
                ? 'bg-primary text-white shadow-lg' 
                : 'text-muted hover:text-white'
            }`}
          >
            <MousePointer2 className="w-4 h-4" />
            Inspect Point
          </button>
          
          <button
            onClick={() => onModeChange('area')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-300 ${
              currentMode === 'area' 
                ? 'bg-primary text-white shadow-lg' 
                : 'text-muted hover:text-white'
            }`}
          >
            <Box className="w-4 h-4" />
            Analyze Area
          </button>
        </div>

        <div className="h-8 w-[1px] bg-white/10 mx-2" />

        {/* Status & Actions */}
        <div className="flex items-center gap-2 pr-2">
          {isLoading ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-xs font-black uppercase tracking-widest">Processing</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {comparisonList.length > 0 && (
                <button 
                  onClick={clearComparison}
                  className="p-3 hover:bg-red-500/10 text-red-500 rounded-full transition-200 group"
                  title="Clear Analysis"
                >
                  <Trash2 className="w-5 h-5 group-hover:scale-110 transition-200" />
                </button>
              )}
              <div className="flex -space-x-2">
                {[...Array(Math.min(3, comparisonList.length))].map((_, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-surface bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mode Status Pill (Floating above) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute -top-12 left-1/2 -translate-x-1/2 glass-pill px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap"
      >
        Drawing <span className="text-secondary uppercase">{currentMode}</span> Enabled
      </motion.div>
    </div>
  );
};

export default FloatingActionPanel;
