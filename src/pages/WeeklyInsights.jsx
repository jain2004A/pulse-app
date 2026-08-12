import React from 'react';
import { motion } from 'framer-motion';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  AreaChart, 
  Area 
} from 'recharts';
import { Sparkles, Award, Flame, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WeeklyInsights = () => {
  const { weeklyData, currentStreak, todayFocusMins } = useApp();

  // Calculate metrics
  const totalCompleted = weeklyData.reduce((acc, curr) => acc + curr.habitsCompleted, 0);
  const totalPossible = weeklyData.reduce((acc, curr) => acc + curr.totalHabits, 0);
  const avgCompletionRate = Math.round((totalCompleted / totalPossible) * 100);
  const totalFocusHours = (weeklyData.reduce((acc, curr) => acc + curr.focusMins, 0) / 60).toFixed(1);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      
      {/* Header Title & Shimmering Best Streak Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-display font-semibold uppercase tracking-wider text-coral">
            7-Day Rhythm Analytics
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-0.5">
            Weekly Insights
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-lavender/70">
            Track consistency, momentum, and focus trends
          </p>
        </div>

        {/* Best Streak Shining Badge */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-coral via-amber to-mint p-0.5 shadow-glow-amber"
        >
          {/* Shimmer sparkle mask */}
          <div className="relative px-4 py-2.5 rounded-[14px] bg-midnight-card flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber/20 text-amber">
              <Award className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400 dark:text-lavender/70">
                <span>Personal Best</span>
                <Sparkles className="w-3 h-3 text-amber" />
              </div>
              <div className="text-sm font-extrabold text-white">
                {currentStreak} Day Flame Streak
              </div>
            </div>

            {/* Shimmer sweep animation */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 pointer-events-none"
            />
          </div>
        </motion.div>
      </div>

      {/* Metrics Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div 
          whileHover={{ y: -3 }}
          className="p-4 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-lavender/60 mb-2">
            <span className="text-[10px] font-bold uppercase">Completion</span>
            <CheckCircle2 className="w-4 h-4 text-mint" />
          </div>
          <div className="font-display text-2xl font-black text-slate-800 dark:text-white">
            {avgCompletionRate}%
          </div>
          <div className="text-[10px] text-slate-500 dark:text-lavender/60 mt-0.5">7-day avg rate</div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -3 }}
          className="p-4 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-lavender/60 mb-2">
            <span className="text-[10px] font-bold uppercase">Focus Time</span>
            <Clock className="w-4 h-4 text-coral" />
          </div>
          <div className="font-display text-2xl font-black text-slate-800 dark:text-white">
            {totalFocusHours} hrs
          </div>
          <div className="text-[10px] text-slate-500 dark:text-lavender/60 mt-0.5">Deep work logged</div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -3 }}
          className="p-4 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-lavender/60 mb-2">
            <span className="text-[10px] font-bold uppercase">Consistency</span>
            <TrendingUp className="w-4 h-4 text-amber" />
          </div>
          <div className="font-display text-2xl font-black text-slate-800 dark:text-white">
            94%
          </div>
          <div className="text-[10px] text-slate-500 dark:text-lavender/60 mt-0.5">Rhythm score</div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -3 }}
          className="p-4 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-lavender/60 mb-2">
            <span className="text-[10px] font-bold uppercase">Habits Done</span>
            <Flame className="w-4 h-4 text-coral" />
          </div>
          <div className="font-display text-2xl font-black text-slate-800 dark:text-white">
            {totalCompleted}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-lavender/60 mt-0.5">Total count</div>
        </motion.div>
      </div>

      {/* Main Bar Chart Container */}
      <div className="p-6 rounded-3xl bg-white/80 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">
              Habit Completions per Day
            </h3>
            <p className="text-xs text-slate-500 dark:text-lavender/70">
              Past 7 days completion count
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-full bg-coral inline-block" /> Completed
            </span>
          </div>
        </div>

        {/* Recharts Bar Chart */}
        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6B6B" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#FFB347" stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94A3B8', fontSize: 12 }} 
                domain={[0, 6]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1B1A3A', 
                  borderRadius: '12px', 
                  borderColor: 'rgba(255,255,255,0.1)',
                  color: '#FFF',
                  fontSize: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)'
                }}
                cursor={{ fill: 'rgba(201, 194, 240, 0.08)' }}
              />
              <Bar 
                dataKey="habitsCompleted" 
                radius={[8, 8, 0, 0]}
                animationDuration={1500}
                animationEasing="ease-out"
              >
                {weeklyData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.habitsCompleted === 6 ? '#4ECCA3' : 'url(#barGradient)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Focus Minutes Area Trend Chart */}
      <div className="p-6 rounded-3xl bg-white/80 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-xl space-y-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">
            Daily Focus Minutes Trend
          </h3>
          <p className="text-xs text-slate-500 dark:text-lavender/70">
            Deep focus duration distribution
          </p>
        </div>

        <div className="h-48 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="focusArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ECCA3" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#4ECCA3" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1B1A3A', 
                  borderRadius: '12px', 
                  borderColor: 'rgba(255,255,255,0.1)',
                  color: '#FFF',
                  fontSize: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="focusMins" 
                stroke="#4ECCA3" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#focusArea)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
