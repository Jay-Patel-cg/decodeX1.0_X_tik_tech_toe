import React from 'react';
import useStore from '../../store/useStore';
import { MousePointer2, Box, Trash2, Play } from 'lucide-react';

const AnalysisTools = ({ onModeChange, currentMode }) => {
  const { clearComparison } = useStore();

  const tools = [
    { id: 'pointer', icon: <MousePointer2 size={18} />, label: 'Inspect Point' },
    { id: 'area', icon: <Box size={18} />, label: 'Analyze Area' },
  ];

  return (
    <div className="absolute left-6 bottom-10 flex items-center gap-3 z-20 pointer-events-auto">
      <div className="p-1 px-4 glass-panel rounded-2xl flex items-center gap-1 shadow-xl">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onModeChange(tool.id)}
            className={`p-3 rounded-xl flex items-center gap-2 transition-all group ${
              currentMode === tool.id 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tool.icon}
            <span className={`text-xs font-bold uppercase tracking-wider overflow-hidden transition-all duration-300 ${
              currentMode === tool.id ? 'max-w-xs' : 'max-w-0'
            }`}>
              {tool.label}
            </span>
          </button>
        ))}
        
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-2" />
        
        <button 
          onClick={clearComparison}
          className="p-3 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors group"
          title="Clear Selection"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {currentMode === 'area' && (
        <div className="px-4 py-3 bg-blue-600 text-white rounded-2xl shadow-xl flex items-center gap-3 animate-pulse">
          <Play size={16} />
          <span className="text-xs font-bold uppercase tracking-widest leading-none">Drawing Active: Click map edges</span>
        </div>
      )}
    </div>
  );
};

export default AnalysisTools;
