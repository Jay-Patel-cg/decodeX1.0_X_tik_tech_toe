import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import MapContainer from '../components/Map/MapContainer';
import ScorePanel from '../components/ScorePanel/ScorePanel';
import ComparisonPanel from '../components/ComparisonPanel/ComparisonPanel';
import { AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';

const Dashboard = () => {
  const [mapMode, setMapMode] = useState('pointer'); // 'pointer' or 'area'
  const [mapTheme, setMapTheme] = useState(() => {
    return localStorage.getItem('mapTheme') || 'night';
  });
  const [showLabels, setShowLabels] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  
  const { currentScoreData, comparisonList } = useStore();

  useEffect(() => {
    localStorage.setItem('mapTheme', mapTheme);
  }, [mapTheme]);

  return (
    <div className="relative w-screen h-screen bg-background text-text-primary overflow-hidden">
      {/* Immersive Background Map */}
      <MapContainer 
        currentMode={mapMode} 
        onModeChange={setMapMode} 
        mapTheme={mapTheme} 
        showLabels={showLabels}
        showHeatmap={showHeatmap}
      />

      {/* Fixed Top Navbar */}
      <Navbar 
        mapTheme={mapTheme} 
        setMapTheme={setMapTheme} 
        showLabels={showLabels}
        setShowLabels={setShowLabels}
      />

      {/* Floating Side Panels (Conditional) */}
      <AnimatePresence>
        {currentScoreData && (
          <div className="absolute top-24 left-6 z-30 w-96 animate-in">
            <ScorePanel />
          </div>
        )}

        {comparisonList.length > 0 && (
          <div className="absolute top-24 right-6 z-30 w-96 animate-in" 
               style={{ bottom: '160px', right: '24px' }}>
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

