import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../../store/useStore';
import { 
  Users, 
  Car, 
  MapPin, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  X,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const ScorePanel = () => {
  const { currentScoreData, setSelectedLocation, setScoreData } = useStore();

  if (!currentScoreData) return null;

  // data structure from backend: total_score, breakdown, summary, status
  const { total_score, breakdown, summary } = currentScoreData;

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 60) return 'text-primary bg-primary/10 border-primary/20';
    if (score >= 40) return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
  };

  const MetricItem = ({ icon: Icon, label, score, value, color, impact }) => (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 transition-300 hover:border-white/10">
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon size={18} />
        </div>
        <div className="flex flex-col items-end">
          <span className="text-lg font-black text-white">{Math.round(score)}%</span>
          {impact === 'positive' ? (
            <TrendingUp size={12} className="text-emerald-500" />
          ) : impact === 'penalty' ? (
            <TrendingDown size={12} className="text-rose-500" />
          ) : null}
        </div>
      </div>
      <p className="text-[10px] text-muted uppercase tracking-widest mb-2 font-bold">{label}</p>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            className={`h-full ${color.split(' ')[0].replace('text-', 'bg-')}`}
          />
        </div>
        <span className="text-xs font-bold text-white/70 whitespace-nowrap">{value}</span>
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      className="flex flex-col glass rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 max-h-[calc(100vh-160px)]"
    >
      <div className="p-6 pb-4 flex items-center justify-between border-b border-white/5">
        <div>
          <h2 className="text-lg font-black text-white uppercase tracking-tight">Site Analysis</h2>
          <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Geoready AI Insight</p>
        </div>
        <button 
          onClick={() => { setScoreData(null); setSelectedLocation(null); }}
          className="p-2 hover:bg-white/10 rounded-full transition-200"
        >
          <X size={20} className="text-muted" />
        </button>
      </div>

      <div className="p-6">
        <div className={`relative flex flex-col items-center p-8 rounded-[2rem] border overflow-hidden ${getScoreColor(total_score)}`}>
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-5xl font-black mb-1 leading-none">{Math.round(total_score)}</span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Readiness Score</span>
          </div>
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3 custom-scrollbar">
        <div className="grid grid-cols-1 gap-3">
          <MetricItem 
            icon={Users} 
            label="Population Density" 
            score={breakdown.population.score}
            value={breakdown.population.value}
            impact={breakdown.population.impact}
            color="text-primary bg-primary/20"
          />
          <MetricItem 
            icon={Car} 
            label="Accessibility Index" 
            score={breakdown.roads.score}
            value={breakdown.roads.value}
            impact={breakdown.roads.impact}
            color="text-emerald-500 bg-emerald-500/20"
          />
          <MetricItem 
            icon={MapPin} 
            label="Market Saturation" 
            score={breakdown.competition.score}
            value={breakdown.competition.value}
            impact={breakdown.competition.impact}
            color="text-amber-500 bg-amber-500/20"
          />
          <MetricItem 
            icon={AlertTriangle} 
            label="Env. Risk Assessment" 
            score={breakdown.environmental_risk.score}
            value={breakdown.environmental_risk.value}
            impact={breakdown.environmental_risk.impact}
            color="text-rose-500 bg-rose-500/20"
          />
        </div>

        <section className="mt-6 p-5 rounded-3xl bg-white/5 border border-white/5">
          <h3 className="flex items-center gap-2 text-[10px] font-black text-muted uppercase tracking-[0.15em] mb-4">
            <Info size={14} className="text-primary" />
            AI Reasoning
          </h3>
          <p className="text-xs text-white/80 leading-relaxed font-medium italic">
            "{summary}"
          </p>
        </section>
      </div>
    </motion.div>
  );
};

export default ScorePanel;
