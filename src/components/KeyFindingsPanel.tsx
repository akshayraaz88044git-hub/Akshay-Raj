import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  Droplet, 
  Trash2, 
  MapPin, 
  Sparkles 
} from 'lucide-react';

export default function KeyFindingsPanel() {
  const findings = [
    {
      id: "finding-1",
      title: "Overall Resolution Rate",
      value: "72%",
      desc: "Total complaints resolved across all active reporting domains",
      trend: "stable",
      color: "indigo",
      icon: CheckCircle2,
      badge: "Target: 80%"
    },
    {
      id: "finding-2",
      title: "Water Leakage Incidents",
      value: "+18%",
      desc: "Spike in pipeline and pressure drop logs reported over previous month",
      trend: "up",
      color: "amber",
      icon: Droplet,
      badge: "Immediate Action Required"
    },
    {
      id: "finding-3",
      title: "Ward 2 Critical Backlog",
      value: "Highest Pending",
      desc: "Requires urgent labor re-allocation and utility repair dispatching",
      trend: "warning",
      color: "rose",
      icon: MapPin,
      badge: "Concentrated Bottleneck"
    },
    {
      id: "finding-4",
      title: "Garbage & Litter Complaints",
      value: "-10%",
      desc: "Decline in sanitation violations following the tourist bin rollout",
      trend: "down",
      color: "emerald",
      icon: Trash2,
      badge: "Policy Success"
    }
  ];

  const getColorClasses = (color: string) => {
    switch(color) {
      case 'emerald':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/20',
          border: 'border-emerald-100 dark:border-emerald-900/30',
          text: 'text-emerald-700 dark:text-emerald-400',
          iconBg: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
          badgeBg: 'bg-emerald-100/60 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
        };
      case 'amber':
        return {
          bg: 'bg-amber-50/70 dark:bg-amber-950/20',
          border: 'border-amber-100/80 dark:border-amber-900/30',
          text: 'text-amber-700 dark:text-amber-400',
          iconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
          badgeBg: 'bg-amber-100/60 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
        };
      case 'rose':
        return {
          bg: 'bg-rose-50/70 dark:bg-rose-950/20',
          border: 'border-rose-100/80 dark:border-rose-900/30',
          text: 'text-rose-700 dark:text-rose-400',
          iconBg: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400',
          badgeBg: 'bg-rose-100/60 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300'
        };
      default:
        return {
          bg: 'bg-indigo-50/70 dark:bg-indigo-950/20',
          border: 'border-indigo-100/80 dark:border-indigo-900/30',
          text: 'text-indigo-700 dark:text-indigo-400',
          iconBg: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400',
          badgeBg: 'bg-indigo-100/60 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300'
        };
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Panel Label */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <Sparkles size={14} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
              Curated Key Findings & Alerts
            </h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              Identified by real-time strategic intelligence & municipal assessment
            </p>
          </div>
        </div>
      </div>

      {/* Grid of highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {findings.map((f, idx) => {
          const classes = getColorClasses(f.color);
          const Icon = f.icon;

          return (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className={`p-4 rounded-2xl border ${classes.border} ${classes.bg} flex flex-col justify-between gap-3 shadow-xs relative overflow-hidden group hover:shadow-sm transition-all`}
            >
              {/* Top Accent line */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-current ${classes.text} opacity-70`} />

              {/* Header block within card */}
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-0.5 max-w-[70%]">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {f.title}
                  </span>
                  <span className={`text-xl font-black tracking-tight ${classes.text}`}>
                    {f.value}
                  </span>
                </div>
                <div className={`p-2 rounded-xl ${classes.iconBg} border border-white/40 dark:border-black/10 shadow-xs group-hover:scale-105 transition-transform`}>
                  <Icon size={16} />
                </div>
              </div>

              {/* Narrative block */}
              <div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {f.desc}
                </p>
              </div>

              {/* Bottom tag / indicator */}
              <div className="flex items-center justify-between pt-1 border-t border-slate-200/40 dark:border-slate-800/20 mt-1">
                <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md ${classes.badgeBg} border border-current/10`}>
                  {f.badge}
                </span>
                
                {f.trend === 'up' && (
                  <span className="flex items-center gap-0.5 text-[10px] font-black text-rose-500 dark:text-rose-400">
                    <TrendingUp size={11} /> +18%
                  </span>
                )}
                {f.trend === 'down' && (
                  <span className="flex items-center gap-0.5 text-[10px] font-black text-emerald-500 dark:text-emerald-400">
                    <TrendingDown size={11} /> -10%
                  </span>
                )}
                {f.trend === 'warning' && (
                  <span className="flex items-center gap-0.5 text-[10px] font-black text-amber-500 dark:text-amber-400">
                    <AlertTriangle size={11} className="animate-bounce" /> Attention
                  </span>
                )}
                {f.trend === 'stable' && (
                  <span className="flex items-center gap-0.5 text-[10px] font-black text-indigo-500 dark:text-indigo-400">
                    <CheckCircle2 size={11} /> Verified
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
