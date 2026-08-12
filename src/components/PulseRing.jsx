import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Activity } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PulseRing = () => {
  const { completedCount, totalHabits, completionRatio } = useApp();

  const percentage = Math.round(completionRatio * 100);

  // SVG Circle calculations
  const radius = 120;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * percentage) / 100;

  // Pulse speed calculation (5s down to 2.5s)
  const heartbeatDuration = Math.max(2.2, 4.5 - completionRatio * 2);

  const getStatusText = () => {
    if (percentage === 100) return 'Peak Rhythm 🎉';
    if (percentage >= 75) return 'In Flow State 🔥';
    if (percentage >= 50) return 'Strong Momentum ✨';
    if (percentage >= 25) return 'Warming Up 🌱';
    return 'Ready to Pulse 💫';
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-6 sm:py-10">
      
      {/* Outer Heartbeat Pulse Ring Glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.7, 0.35],
        }}
        transition={{
          duration: heartbeatDuration,
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
        className="absolute w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] rounded-full bg-gradient-to-tr from-coral via-amber to-mint opacity-40 blur-2xl pointer-events-none"
      />

      {/* Main SVG Circular Ring */}
      <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 300 300">
          <defs>
            {/* Soft Gradient for the unfilled track */}
            <linearGradient id="ringTrack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C9C2F0" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1B1A3A" stopOpacity="0.3" />
            </linearGradient>

            {/* Glowing Active Gradient */}
            <linearGradient id="ringActive" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B6B" />
              <stop offset="50%" stopColor="#FFB347" />
              <stop offset="100%" stopColor="#4ECCA3" />
            </linearGradient>

            {/* Drop Shadow Glow Filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Track Circle */}
          <circle
            cx="150"
            cy="150"
            r={radius}
            stroke="url(#ringTrack)"
            strokeWidth={strokeWidth}
            fill="none"
          />

          {/* Animated Progress Circle */}
          <motion.circle
            cx="150"
            cy="150"
            r={radius}
            stroke="url(#ringActive)"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            strokeLinecap="round"
            filter="url(#glow)"
          />
        </svg>

        {/* Center Content Card */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            key={completedCount}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-1.5 mb-1 px-3 py-1 rounded-full bg-coral/15 border border-coral/30 text-coral text-xs font-display font-semibold">
              <Heart className="w-3.5 h-3.5 fill-coral animate-pulse" />
              <span>{getStatusText()}</span>
            </div>

            <div className="flex items-baseline justify-center">
              <span className="font-display text-5xl sm:text-6xl font-black text-slate-800 dark:text-white tracking-tight">
                {percentage}
              </span>
              <span className="font-display text-2xl font-bold text-coral ml-1">%</span>
            </div>

            <p className="text-sm font-semibold text-slate-500 dark:text-lavender/80 mt-1">
              {completedCount} of {totalHabits} completed
            </p>
          </motion.div>
        </div>

      </div>

      {/* Subtext info pill */}
      <motion.div 
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-lavender/70 bg-white/40 dark:bg-midnight-card/40 px-3 py-1 rounded-full border border-lavender/20 dark:border-white/5"
      >
        <Activity className="w-3.5 h-3.5 text-coral" />
        <span>Ambient pulse speed linked to daily progress</span>
      </motion.div>

    </div>
  );
};
