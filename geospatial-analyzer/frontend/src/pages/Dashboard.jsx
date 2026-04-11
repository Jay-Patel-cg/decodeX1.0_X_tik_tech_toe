import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import MapContainer from '../components/Map/MapContainer';
import ScorePanel from '../components/ScorePanel/ScorePanel';
import ComparisonPanel from '../components/ComparisonPanel/ComparisonPanel';
import { AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';

const Dashboard = () => {
  const [mapMode, setMapMode] = useState('pointer'); // 'pointer' or 'area'
  const { currentScoreData, comparisonList } = useStore();

  return (
    <div className="relative w-screen h-screen bg-background text-text-primary overflow-hidden">
      {/* Immersive Background Map */}
      <MapContainer currentMode={mapMode} onModeChange={setMapMode} />

      {/* Fixed Top Navbar */}
      <Navbar />

      {/* Floating Side Panels (Conditional) */}
      <AnimatePresence>
        {currentScoreData && (
          <div className="absolute top-24 left-6 z-30 w-96 animate-in">
            <ScorePanel />
          </div>
        )}

        {comparisonList.length > 0 && (
          <div className="absolute top-24 right-6 z-30 w-96 animate-in" 
               style={{ top: 'auto', bottom: '160px', right: '24px' }}>
            <ComparisonPanel />
          </div>
        )}
      </AnimatePresence>

      {/* Ambient background noise/texture if desired */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
  );
};

export default Dashboard;
