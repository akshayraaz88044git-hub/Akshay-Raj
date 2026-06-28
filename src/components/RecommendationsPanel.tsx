import { motion } from 'motion/react';
import { Lightbulb, Layers, Zap, DollarSign, ListOrdered } from 'lucide-react';
import { ImprovementRecommendation } from '../types';

interface RecommendationsPanelProps {
  recommendations: ImprovementRecommendation[];
}

export default function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-950/40 text-rose-700 dark:text-rose-400';
      case 'Medium':
        return 'bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-950/40 text-amber-700 dark:text-amber-400';
      default:
        return 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-950/40 text-emerald-700 dark:text-emerald-400';
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20">
            <Lightbulb size={16} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
              Strategic Municipal Recommendations
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              AI-formulated urban planning improvements, impact metrics, and implementation roadmaps
            </p>
          </div>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full"
      >
        {recommendations.map((rec) => (
          <motion.div
            key={rec.id}
            variants={cardVariants}
            className="p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900/40 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            {/* Top Row: Title & ID */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                  {rec.id}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityBadge(rec.priority)}`}>
                  {rec.priority} Priority
                </span>
              </div>

              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-tight mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {rec.title}
              </h4>

              {/* Area & Cost Tags */}
              <div className="flex items-center gap-2 mb-4 flex-wrap text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                <span className="px-2 py-0.5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200/30">
                  📍 {rec.area}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200/30 flex items-center">
                  <DollarSign size={10} className="text-slate-400" /> Cost: {rec.estimatedCost}
                </span>
              </div>

              {/* Impact / Effort Meters */}
              <div className="grid grid-cols-2 gap-4 py-3 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 mb-5">
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">
                    <span className="flex items-center gap-1"><Zap size={10} className="text-amber-500" /> IMPACT</span>
                    <span className="text-slate-700 dark:text-slate-300">{rec.impactScore}/10</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full" 
                      style={{ width: `${rec.impactScore * 10}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">
                    <span className="flex items-center gap-1"><Layers size={10} className="text-slate-400" /> EFFORT</span>
                    <span className="text-slate-700 dark:text-slate-300">{rec.effortScore}/10</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full bg-slate-500 rounded-full" 
                      style={{ width: `${rec.effortScore * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Actionable Steps */}
              <div className="mb-4">
                <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 block mb-2 flex items-center gap-1">
                  <ListOrdered size={12} /> Roadmap Action Steps
                </span>
                <ul className="space-y-1.5 pl-1">
                  {rec.actionableSteps.map((step, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 leading-normal flex items-start gap-2">
                      <span className="text-indigo-500 dark:text-indigo-400 font-extrabold text-[11px] select-none mt-0.5">
                        {idx + 1}.
                      </span>
                      <span className="font-medium">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Expected Benefit Statement */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/60">
              <span className="text-[9px] font-extrabold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest block mb-1">
                EXPECTED OUTCOME / BENEFIT
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {rec.benefitDescription}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
