import React from 'react';
import { Plus, Minus, Compass, Search } from 'lucide-react';

const MapControls = () => {
  return (
    <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
      <div className="flex flex-col gap-1 p-1 glass-panel rounded-xl shadow-xl pointer-events-auto">
        <button className="map-control-btn border-none shadow-none bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800">
          <Plus size={20} className="dark:text-white" />
        </button>
        <div className="h-px bg-slate-200 dark:bg-slate-700 mx-1" />
        <button className="map-control-btn border-none shadow-none bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800">
          <Minus size={20} className="dark:text-white" />
        </button>
      </div>
      
      <button className="map-control-btn glass-panel border-none rounded-xl">
        <Compass size={20} className="dark:text-white" />
      </button>

      <div className="mt-4 flex flex-col gap-2">
        <button className="map-control-btn glass-panel border-none rounded-xl bg-blue-600 text-white hover:bg-blue-700">
          <Search size={20} />
        </button>
      </div>
    </div>
  );
};

export default MapControls;
