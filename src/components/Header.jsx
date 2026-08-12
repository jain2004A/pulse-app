import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Plus, Activity, Flame, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header = () => {
  const { theme, toggleTheme, openAddModal, currentStreak } = useApp();

  const timeGreeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return { text: 'Morning Glow', icon: '🌅', color: 'from-amber-400 to-coral' };
    if (hour >= 12 && hour < 17) return { text: 'Afternoon Focus', icon: '☀️', color: 'from-coral to-amber-500' };
    if (hour >= 17 && hour < 21) return { text: 'Dusk Rhythm', icon: '🌆', color: 'from-lavender to-coral' };
    return { text: 'Night Shift', icon: '🌙', color: 'from-lavender to-indigo-400' };
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full px-4 sm:px-8 py-4 backdrop-blur-xl border-b border-lavender/10 dark:border-white/5 bg-midnight/30 dark:bg-midnight-dark/40 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand & Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-coral to-amber shadow-glow-coral group-hover:scale-105 transition-transform duration-300">
            <Activity className="w-5 h-5 text-white animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber"></span>
            </span>
          </div>
          <div>
            <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-800 dark:text-white flex items-center gap-2">
              PULSE
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-coral/15 text-coral border border-coral/30">
                v2.0
              </span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-lavender/70 font-medium">
              Living Focus & Habit Realm
            </p>
          </div>
        </motion.div>

        {/* Time of Day & Streak Stats */}
        <div className="hidden md:flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            <span>{timeGreeting.icon}</span>
            <span className={`bg-gradient-to-r ${timeGreeting.color} bg-clip-text text-transparent`}>
              {timeGreeting.text}
            </span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber/15 border border-amber/30 text-amber-600 dark:text-amber font-semibold text-xs shadow-glow-amber"
          >
            <Flame className="w-4 h-4 fill-amber animate-bounce" />
            <span>{currentStreak} Day Streak</span>
          </motion.div>
        </div>

        {/* Right Action Tools: Add Habit & Theme Switcher */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-coral to-amber hover:from-coral-glow hover:to-amber-glow text-white font-display font-semibold text-xs sm:text-sm shadow-glow-coral transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Habit</span>
          </motion.button>

          {/* Light / Dark Mode Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9, rotate: -15 }}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl bg-white/80 dark:bg-midnight-card border border-lavender/20 dark:border-white/10 text-slate-700 dark:text-lavender hover:text-coral transition-colors shadow-sm"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber animate-spin-slow" />
            ) : (
              <Moon className="w-5 h-5 text-midnight" />
            )}
          </motion.button>
        </div>

      </div>
    </header>
  );
};
