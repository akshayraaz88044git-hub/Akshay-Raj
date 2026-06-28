import { motion } from 'motion/react';
import { ClipboardList, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { KeyStatistics } from '../types';

interface MetricCardsProps {
  stats: KeyStatistics;
}

export default function MetricCards({ stats }: MetricCardsProps) {
  const cardData = [
    {
      id: "stat-total",
      title: "Total Reported Issues",
      value: stats.totalIssues,
      subtitle: "Accumulated citizen reports",
      icon: ClipboardList,
      color: "from-slate-500/10 to-slate-500/5 border-slate-200/60 dark:border-slate-800/60",
      iconColor: "text-slate-600 dark:text-slate-400",
    },
    {
      id: "stat-resolved",
      title: "Resolved Cases",
      value: stats.resolvedIssues,
      subtitle: `Resolution Rate: ${((stats.resolvedIssues / (stats.totalIssues || 1)) * 100).toFixed(1)}%`,
      icon: CheckCircle2,
      color: "from-emerald-500/10 to-emerald-500/5 border-emerald-200/60 dark:border-emerald-800/60",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      id: "stat-active",
      title: "Active Backlog",
      value: stats.inProgressIssues + stats.openIssues,
      subtitle: `${stats.inProgressIssues} In Progress, ${stats.openIssues} Open`,
      icon: AlertTriangle,
      color: "from-amber-500/10 to-amber-500/5 border-amber-200/60 dark:border-amber-800/60",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
      id: "stat-speed",
      title: "Avg Resolution Speed",
      value: `${stats.averageResolutionDays} Days`,
      subtitle: "Turnaround time from logging",
      icon: Clock,
      color: "from-blue-500/10 to-blue-500/5 border-blue-200/60 dark:border-blue-800/60",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
    >
      {cardData.map((card) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            id={card.id}
            variants={itemVariants}
            className={`p-5 rounded-2xl bg-gradient-to-br ${card.color} border backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden flex flex-col justify-between`}
          >
            {/* Background Accent Deco */}
            <div className="absolute right-[-20px] bottom-[-20px] opacity-[0.02] dark:opacity-[0.04]">
              <Icon size={120} />
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.title}
              </span>
              <div className={`p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-xs ${card.iconColor}`}>
                <Icon size={18} />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {card.value}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium flex items-center gap-1">
                {card.subtitle}
              </span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
