import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { TrendingUp, Layers } from 'lucide-react';
import { MonthlyTrend, CategoryRate } from '../types';

interface TrendsChartsProps {
  monthlyTrends: MonthlyTrend[];
  categoryRates: CategoryRate[];
}

export default function TrendsCharts({ monthlyTrends, categoryRates }: TrendsChartsProps) {
  // Custom tooltips to fit our clean slate/dark theme
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-slate-900 border border-slate-800 text-slate-100 rounded-xl shadow-lg text-xs leading-5">
          <p className="font-semibold text-slate-400 mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: entry.color }}></span>
              {entry.name}: <span className="font-bold text-slate-100">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-slate-900 border border-slate-800 text-slate-100 rounded-xl shadow-lg text-xs leading-5">
          <p className="font-semibold text-slate-400 mb-1">{label}</p>
          <p className="text-emerald-400 font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
            Resolution Rate: {payload[0].value.toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      {/* Monthly Volume Trends */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900/40 shadow-sm flex flex-col"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              <TrendingUp size={16} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
                Monthly Volumetric Trend
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Comparing reported vs. resolved cases over time
              </p>
            </div>
          </div>
        </div>

        {/* Chart Container */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800/60" />
              <XAxis 
                dataKey="month" 
                tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} 
                axisLine={false} 
                tickLine={false} 
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} 
                axisLine={false} 
                tickLine={false} 
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="top" 
                height={36} 
                iconType="circle" 
                iconSize={8}
                wrapperStyle={{ fontSize: '11px', fontWeight: 600, color: '#64748b' }}
              />
              <Area 
                name="Reported" 
                type="monotone" 
                dataKey="reportedCount" 
                stroke="#4f46e5" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorReported)" 
              />
              <Area 
                name="Resolved" 
                type="monotone" 
                dataKey="resolvedCount" 
                stroke="#10b981" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorResolved)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Scrollable Monthly Summaries */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 overflow-y-auto max-h-32 pr-1 space-y-2 text-xs">
          <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 block mb-2">
            Monthly Activity Logs
          </span>
          {monthlyTrends.map((trend, idx) => (
            <div key={idx} className="flex items-start justify-between gap-4 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors">
              <span className="font-semibold text-slate-700 dark:text-slate-300 min-w-[90px]">
                {trend.month}
              </span>
              <p className="text-slate-500 dark:text-slate-400 leading-normal flex-1 font-medium">
                {trend.trendDescription}
              </p>
              <div className="flex gap-1.5 text-[10px] font-bold whitespace-nowrap">
                <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-1.5 py-0.5 rounded">
                  +{trend.reportedCount}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
                  ✓{trend.resolvedCount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Category Resolution Rates */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900/40 shadow-sm flex flex-col"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Layers size={16} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
                Resolution Rate by Category
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Percentage of resolved items within each urban domain
              </p>
            </div>
          </div>
        </div>

        {/* Chart Container */}
        <div className="h-72 w-full flex-1 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryRates} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800/60" />
              <XAxis 
                dataKey="category" 
                tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} 
                axisLine={false} 
                tickLine={false} 
              />
              <YAxis 
                domain={[0, 100]} 
                tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} 
                axisLine={false} 
                tickLine={false} 
                unit="%"
              />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.05)' }} />
              <Bar 
                name="Resolution Rate" 
                dataKey="rate" 
                fill="#10b981" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Metrics */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
          {categoryRates.map((cat, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/40">
              <span className="font-semibold text-slate-600 dark:text-slate-400 truncate mr-2" title={cat.category}>
                {cat.category}
              </span>
              <span className={`font-bold whitespace-nowrap ${cat.rate >= 80 ? 'text-emerald-500' : cat.rate >= 50 ? 'text-amber-500' : 'text-rose-500'}`}>
                {cat.rate.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
