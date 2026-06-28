import { motion } from 'motion/react';
import { MapPin, CheckCircle, Clock } from 'lucide-react';
import { AreaWiseInsight } from '../types';

interface AreaInsightsProps {
  insights: AreaWiseInsight[];
}

export default function AreaInsights({ insights }: AreaInsightsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  const getStatusConfig = (color: string) => {
    switch (color) {
      case 'emerald':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-950/40',
          text: 'text-emerald-700 dark:text-emerald-400',
          progress: 'bg-emerald-500',
          indicator: 'bg-emerald-500',
          badge: 'Emerald (High Clearance)',
        };
      case 'amber':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-950/40',
          text: 'text-amber-700 dark:text-amber-400',
          progress: 'bg-amber-500',
          indicator: 'bg-amber-500',
          badge: 'Amber (Active Backlog)',
        };
      case 'rose':
        return {
          bg: 'bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-950/40',
          text: 'text-rose-700 dark:text-rose-400',
          progress: 'bg-rose-500',
          indicator: 'bg-rose-500',
          badge: 'Rose (Critical Lagging)',
        };
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-950/40',
          text: 'text-blue-700 dark:text-blue-400',
          progress: 'bg-blue-500',
          indicator: 'bg-blue-500',
          badge: 'Blue (Under Audit)',
        };
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20">
          <MapPin size={16} />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
            Area-Wise Regional Assessments
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            Geographic issue profiles, structural progress ratios, and localized AI findings
          </p>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {insights.map((insight, idx) => {
          const status = getStatusConfig(insight.statusColor);
          const completionRate = (insight.resolvedCount / (insight.issueCount || 1)) * 100;

          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900/40 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Top Row: Region & Progress Ratio */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-slate-400" />
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
                      {insight.areaName}
                    </span>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${status.bg} ${status.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.indicator} animate-pulse`} />
                    {insight.resolvedCount}/{insight.issueCount} Resolved
                  </div>
                </div>

                {/* Localized Category Tag */}
                <div className="mb-4">
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
                    Primary Sector Burden
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/30">
                    {insight.primaryCategory}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">
                    <span>CLEARANCE RATE</span>
                    <span>{completionRate.toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      className={`h-full ${status.progress}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${completionRate}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>

              {/* AI Insight Text Box */}
              <div className="mt-2 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium italic">
                  "{insight.aiInsightText}"
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
