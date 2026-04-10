import React, { useRef, useEffect, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { analysisService } from '../services/api';

const FinalMap = ({ onPointSelected, onIsLoading }) => {
    const containerRef = useRef(null);
    const mapObj = useRef(null);
    const layers = useRef({ markers: L.layerGroup(), heatmap: L.layerGroup() });

    useEffect(() => {
        if (!containerRef.current) return;

        // Initialize Map
        mapObj.current = L.map(containerRef.current).setView([23.0225, 72.5714], 14);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap'
        }).addTo(mapObj.current);

        layers.current.markers.addTo(mapObj.current);
        layers.current.heatmap.addTo(mapObj.current);

        // Click Handler
        mapObj.current.on('click', async (e) => {
            const { lat, lng } = e.latlng;
            onPointSelected({ lat, lng });
            onIsLoading(true);

            try {
                layers.current.markers.clearLayers();
                
                // Add Circle Marker
                const marker = L.circleMarker([lat, lng], { 
                    radius: 8, 
                    color: '#00f7ff',
                    fillColor: '#00f7ff',
                    fillOpacity: 0.6
                }).addTo(layers.current.markers);
                
                marker.bindPopup(`<div style="color:#000; font-family: sans-serif;">Analysing...</div>`).openPopup();

                // Fetch Score & Isochrone
                const [scoreData, isoData] = await Promise.all([
                    analysisService.getScore(lat, lng),
                    analysisService.getIsochrone(lat, lng)
                ]);

                if (isoData && isoData.geometry) {
                    L.geoJSON(isoData.geometry, { 
                        style: { color: '#00f7ff', weight: 1.5, fillOpacity: 0.1 } 
                    }).addTo(layers.current.markers);
                }

                marker.setPopupContent(`
                    <div style="color:#000; font-family: sans-serif; min-width: 140px;">
                        <h4 style="margin:0; color:#0f172a;">Score: ${scoreData.total_score}</h4>
                        <p style="margin:4px 0 0 0; font-size:12px;">${scoreData.summary}</p>
                    </div>
                `).openPopup();

            } catch (err) {
                console.error("Map Action Error:", err);
            } finally {
                onIsLoading(false);
            }
        });

        return () => {
            if (mapObj.current) {
                mapObj.current.remove();
                mapObj.current = null;
            }
        };
    }, []);

    return (
        <div 
            ref={containerRef} 
            style={{ width: '100%', height: '100%', background: '#0f172a' }} 
        />
    );
};

export default FinalMap;
