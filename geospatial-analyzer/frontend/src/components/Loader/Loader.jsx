import React from 'react';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm z-50 pointer-events-auto"
    >
      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-4 border border-white/20">
        <Loader2 className="animate-spin text-blue-500" size={40} />
        <div className="text-center">
          <p className="font-bold text-slate-900 dark:text-white">AI Analyzing Site</p>
          <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Aggregating Geospatial Data...</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
