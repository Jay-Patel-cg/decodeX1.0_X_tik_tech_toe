import React, { useState } from 'react';
import useStore from '../../store/useStore';
import RecommendationsView from '../RecommendationsView/RecommendationsView';
import { 
  Layers, 
  Target, 
  Map as MapIcon, 
  BarChart3, 
  Settings, 
  Hexagon, 
  CloudRain,
  Navigation,
  Sparkles,
  LayoutDashboard
} from 'lucide-react';

const Sidebar = () => {
  const { activeLayers, toggleLayer } = useStore();
  const [activeTab, setActiveTab] = useState('layers'); // 'layers' or 'recommendations'

  const layerItems = [
    { id: 'heatmap', name: 'Population Heatmap', icon: <MapIcon size={18} /> },
    { id: 'clusters', name: 'Competitor Clusters', icon: <Hexagon size={18} /> },
    { id: 'isochrones', name: 'Travel Time Zones', icon: <Navigation size={18} /> },
    { id: 'environment', name: 'Environmental Risk', icon: <CloudRain size={18} /> },
  ];

  return (
    <aside className="w-96 h-full flex flex-col glass-panel shadow-2xl z-20 pointer-events-auto border-r border-white/10">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Target className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
            GeoReady AI
          </h1>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex px-4 pt-4 gap-2">
        <button 
          onClick={() => setActiveTab('layers')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
            activeTab === 'layers' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
              : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <LayoutDashboard size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">Layers</span>
        </button>
        <button 
          onClick={() => setActiveTab('recommendations')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
            activeTab === 'recommendations' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
              : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">AI Picks</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'layers' ? (
          <div className="space-y-6">
            <section>
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 px-2">
                Analysis Layers
              </h2>
              <div className="space-y-1">
                {layerItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleLayer(item.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                      activeLayers[item.id]
                        ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.icon}
                    <span className="text-sm font-medium">{item.name}</span>
                    {activeLayers[item.id] && (
                      <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
                    )}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <RecommendationsView />
        )}
      </div>

      <div className="p-4 border-t border-white/10 bg-black/5 dark:bg-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate dark:text-white">Senior Architect</p>
            <p className="text-[10px] text-slate-500 truncate mt-0.5 uppercase tracking-wider">Full SaaS Access</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
