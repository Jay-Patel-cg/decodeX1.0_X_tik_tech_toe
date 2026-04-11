import React from 'react';
import useStore from '../../store/useStore';
import { Star, MapPin, ChevronRight, TrendingUp } from 'lucide-react';

const RecommendationsView = () => {
  const { recommendations, setMapCenter, setMapZoom, setSelectedLocation } = useStore();

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
          <Star className="text-slate-400" size={24} />
        </div>
        <p className="text-sm font-medium text-slate-500">No recommendations available.</p>
        <p className="text-xs text-slate-400 mt-1">Select a region to find the best spots.</p>
      </div>
    );
  }

  const handleRecommendClick = (rec) => {
    const [lng, lat] = rec.coordinates;
    setMapCenter([lng, lat]);
    setMapZoom(15);
    setSelectedLocation({ lat, lng });
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-lg font-bold flex items-center gap-2 dark:text-white">
          <TrendingUp className="text-blue-500" size={20} />
          Top Recommendations
        </h2>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">AI-Optimal Sites</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {recommendations.map((rec, idx) => (
          <button
            key={rec.h3_index}
            onClick={() => handleRecommendClick(rec)}
            className="w-full text-left p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 hover:border-blue-500/50 hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">
                Rank #{idx + 1}
              </span>
              <span className="text-sm font-black text-blue-500">{rec.score}%</span>
            </div>
            
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700/50 text-slate-500">
                <MapPin size={14} />
              </div>
              <p className="text-xs font-mono text-slate-500 truncate">{rec.h3_index}</p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-medium uppercase truncate mr-2">
                H3 Cell: {rec.h3_index.slice(0, 8)}...
              </span>
              <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsView;
