import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Map as MapIcon, 
  Users, 
  Zap, 
  ShieldAlert, 
  Search, 
  Settings, 
  User,
  ChevronDown,
  Activity
} from 'lucide-react';
import useStore from '../../store/useStore';
import SettingsDropdown from '../SettingsDropdown';
import LayerPanel from '../Map/LayerPanel';

const navItems = [
  { id: 'layers', label: 'Layers', icon: Layers },
  { id: 'ai-picks', label: 'AI Picks', icon: Zap },
  { id: 'population', label: 'Population', icon: Users },
  { id: 'competitors', label: 'Competitors', icon: Activity },
  { id: 'travel-time', label: 'Travel Time', icon: MapIcon },
  { id: 'environmental', label: 'Environmental', icon: ShieldAlert },
];

const Navbar = ({ mapTheme, setMapTheme, showLabels, setShowLabels }) => {
  const [activePanel, setActivePanel] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { isLoading } = useStore();

  const togglePanel = (id) => {
    setActivePanel(activePanel === id ? null : id);
    if (isSettingsOpen) setIsSettingsOpen(false);
  };

  const toggleSettings = () => {
    setIsSettingsOpen(!isSettingsOpen);
    if (activePanel) setActivePanel(null);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 glass flex items-center justify-between px-6 mx-4 mt-4 rounded-2xl shadow-2xl transition-all duration-300">
      {/* Left: Logo */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-110 transition-300">
          <Layers className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">GeoReady <span className="text-primary italic">AI</span></span>
      </div>

      {/* Center: Navigation */}
      <div className="hidden md:flex items-center gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => togglePanel(item.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-300 hover:bg-white/5 ${
              activePanel === item.id 
                ? 'text-primary bg-primary/10 shadow-inner' 
                : 'text-muted hover:text-white'
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
            <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${activePanel === item.id ? 'rotate-180' : ''}`} />
          </button>
        ))}
      </div>

      {/* Right: Actions */}
      <div className="relative flex items-center gap-3">
        <button className="p-2.5 rounded-xl hover:bg-white/5 text-muted hover:text-white transition-300 group">
          <Search className="w-5 h-5 group-hover:scale-110 transition-200" />
        </button>
        <button 
          onClick={toggleSettings}
          className={`p-2.5 rounded-xl transition-300 group ${
            isSettingsOpen ? 'text-primary bg-primary/10' : 'text-muted hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className={`w-5 h-5 group-hover:rotate-45 transition-300 ${isSettingsOpen ? 'rotate-45' : ''}`} />
        </button>
        
        <div className="h-8 w-[1px] bg-white/10 mx-1" />
        
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-emerald-500 flex items-center justify-center p-[1px] cursor-pointer hover:scale-105 transition-300 shadow-lg shadow-primary/20">
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>

        {/* Settings Dropdown */}
        <AnimatePresence>
          {isSettingsOpen && (
            <SettingsDropdown 
              isOpen={isSettingsOpen}
              onClose={() => setIsSettingsOpen(false)}
              mapTheme={mapTheme}
              setMapTheme={setMapTheme}
              showLabels={showLabels}
              setShowLabels={setShowLabels}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Floating Panels Container */}
      <AnimatePresence>
        {activePanel === 'layers' && (
          <LayerPanel onClose={() => setActivePanel(null)} />
        )}
      </AnimatePresence>
    </nav>
  );
};


export default Navbar;
