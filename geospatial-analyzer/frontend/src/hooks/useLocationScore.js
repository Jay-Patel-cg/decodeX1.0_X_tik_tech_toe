import { useEffect } from 'react';
import useStore from '../store/useStore';
import siteApi from '../services/api';

export const useLocationScore = () => {
  const { 
    selectedLocation, 
    setScoreData, 
    setIsochroneData, 
    setLoading,
    setError 
  } = useStore();

  useEffect(() => {
    if (!selectedLocation) return;

    const fetchAnalysis = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const { lat, lng } = selectedLocation;
        
        // Concurrent fetching for performance
        const [scoreResp, isoResp] = await Promise.all([
          siteApi.getScore(lat, lng),
          siteApi.getIsochrones(lat, lng)
        ]);

        if (scoreResp.success) {
          setScoreData(scoreResp.data);
        }
        
        if (isoResp.success) {
          setIsochroneData(isoResp.data);
        }

      } catch (err) {
        console.error("Analysis Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [selectedLocation]);
};
