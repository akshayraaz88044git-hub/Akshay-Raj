import { motion } from 'motion/react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { ResolutionRateInfo } from '../types';

interface ResolutionDialProps {
  resolutionData: ResolutionRateInfo;
}

export default function ResolutionDial({ resolutionData }: ResolutionDialProps) {
  const rate = resolutionData.overallRate;
  
  // Circular gauge settings
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (rate / 100) * circumference;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch w-full">
      {/* Radial Dial Container */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="md:col-span-4 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900/40 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/40">
          <TrendingUp size={10} />
          Resolution Rate
        </div>

        <div className="relative w-40 h-40 flex items-center justify-center mt-4">
          {/* Radial Track & Indicator */}
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              className="stroke-slate-100 dark:stroke-slate-800"
              strokeWidth="10"
              fill="transparent"
            />
            {/* Active gauge */}
            <motion.circle
              cx="80"
              cy="80"
              r={radius}
              className="stroke-emerald-500"
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>

          {/* Centered value */}
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
              {rate.toFixed(1)}%
            </span>
            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5">
              Closed
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 text-center max-w-xs font-medium">
          Percentage of logged citizen complaints that have reached 'Resolved' status.
        </p>
      </motion.div>

      {/* Dynamic Summary speech-bubble Container */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="md:col-span-8 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-slate-500/5 dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-slate-900/10 flex flex-col justify-between shadow-sm relative overflow-hidden"
      >
        <div className="absolute right-[-10px] top-[-10px] opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
          <Sparkles size={160} />
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <Sparkles size={16} />
          </div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight flex items-center gap-1.5">
            Analyst Executive Summary
          </h3>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic">
            "{resolutionData.summaryText}"
          </p>
        </div>

        {/* Priority and Category Highlights */}
        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/40">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              Top Resolving Category
            </span>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/10">
                {resolutionData.byCategory.length > 0 
                  ? [...resolutionData.byCategory].sort((a, b) => b.rate - a.rate)[0]?.category 
                  : "N/A"}
              </span>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {resolutionData.byCategory.length > 0 
                  ? [...resolutionData.byCategory].sort((a, b) => b.rate - a.rate)[0]?.rate.toFixed(0) 
                  : "0"}% Rate
              </span>
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              Critical Urgency Resolution
            </span>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/10">
                Critical Priority
              </span>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {resolutionData.byPriority.find(p => p.priority === "Critical")?.rate.toFixed(0) || "100"}% Rate
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
