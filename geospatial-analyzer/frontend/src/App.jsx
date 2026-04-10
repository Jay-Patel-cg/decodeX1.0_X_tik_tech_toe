import React, { useState, useEffect } from 'react';
import Map from './components/Map';
import { analysisService } from './services/api';
import { MapPin, TrendingUp, Info, Activity, Layers, Download } from 'lucide-react';
import './App.css';

function App() {
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await analysisService.getStats();
        setStats(res.data);
      } catch (err) {
        console.error("Stats fail", err);
      }
    };
    fetchInventory();
  }, []);

  return (
    <div className="app-container">
      {/* Header Bar */}
      <header className="main-header">
        <div className="logo">
          <Activity size={24} className="icon-pulse" />
          <h1>GeoReady <span>AI</span></h1>
        </div>
        <div className="header-actions">
          <button className="btn-secondary"><Layers size={18} />Layers</button>
          <button className="btn-primary"><Download size={18} />Export Report</button>
        </div>
      </header>

      <main className="content">
        {/* Sidebar Analytics */}
        <aside className="sidebar">
          <section className="section">
            <div className="section-title">
              <Info size={18} />
              <h2>Active Inventory</h2>
            </div>
            <div className="stats-grid">
              {Object.entries(stats).map(([k, v]) => (
                <div key={k} className="stat-card">
                  <span className="stat-label">{k.replace('_', ' ')}</span>
                  <span className="stat-value">{v}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="section score-details">
            <div className="section-title">
              <TrendingUp size={18} />
              <h2>Live Site Insights</h2>
            </div>
            
            {selectedPoint ? (
              <div className="point-info">
                <div className="coord-badge">
                  <MapPin size={14} />
                  {selectedPoint.lat.toFixed(4)}, {selectedPoint.lng.toFixed(4)}
                </div>
                <div className="placeholder-text">
                  Click markers to view deep-dive analytics.
                </div>
              </div>
            ) : (
              <div className="empty-state">
                Click anywhere on the map to start AI site analysis.
              </div>
            )}
          </section>

          <footer className="sidebar-footer">
            <p>© 2026 Prama Innovations AI</p>
          </footer>
        </aside>

        {/* Map Rendering Container */}
        <div className="map-view">
          {isLoading && (
            <div className="loading-overlay">
              <div className="loader"></div>
              <p>Analyzing Site Suitability...</p>
            </div>
          )}
          <Map onPointSelected={setSelectedPoint} onIsLoading={setIsLoading} />
        </div>
      </main>
    </div>
  );
}

export default App;
