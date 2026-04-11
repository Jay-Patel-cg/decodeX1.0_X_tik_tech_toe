import React from 'react';
import useStore from '../../store/useStore';
import { Layers, X, Trophy, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ComparisonPanel = () => {
  const { comparisonList, clearComparison } = useStore();

  if (comparisonList.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 200, opacity: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-4xl glass-panel shadow-2xl z-20 rounded-[2rem] overflow-hidden flex flex-col pointer-events-auto"
      >
        <div className="px-8 py-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Layers className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold dark:text-white leading-none">Location Comparison</h2>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Comparing {comparisonList.length} sites</p>
            </div>
          </div>
          <button 
            onClick={clearComparison}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors flex items-center gap-2"
          >
            <span className="text-xs font-semibold text-slate-500">Clear All</span>
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto">
          {comparisonList.map((item, idx) => (
            <div 
              key={idx}
              className={`p-6 rounded-[1.5rem] bg-white dark:bg-slate-800/50 border transition-all ${
                item.rank === 1 ? 'border-blue-500 shadow-lg shadow-blue-500/10 scale-105' : 'border-slate-100 dark:border-slate-700/50'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Site #{idx + 1}</span>
                {item.rank === 1 && (
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500">
                    <Trophy size={10} />
                    <span className="text-[10px] font-bold uppercase">Best</span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-black dark:text-white">{item.final_score}</span>
                <span className="text-xs font-bold text-slate-500 uppercase">Score</span>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Coordinates</span>
                  <span className="text-xs font-mono dark:text-slate-300">{item.location.lat.toFixed(4)}, {item.location.lng.toFixed(4)}</span>
                </div>
                
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/50">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle size={14} className="text-blue-500" />
                    <span className="text-[10px] font-bold uppercase text-slate-500">Industry Verdict</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.final_score > 70 ? 'Primary candidate for immediate activation.' : 'Requires further infrastructure auditing.'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonPanel;
