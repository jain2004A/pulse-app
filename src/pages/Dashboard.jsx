import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flame, Clock, Plus, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PulseRing } from '../components/PulseRing';
import { HabitCard } from '../components/HabitCard';

const FILTERS = ['All', 'Morning', 'Afternoon', 'Evening', 'Mind', 'Body'];

export const Dashboard = () => {
  const { habits, openAddModal, currentStreak, todayFocusMins, completedCount, totalHabits } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredHabits = habits.filter((h) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Morning') return h.timeOfDay === 'Morning';
    if (selectedFilter === 'Afternoon') return h.timeOfDay === 'Afternoon';
    if (selectedFilter === 'Evening') return h.timeOfDay === 'Evening';
    if (selectedFilter === 'Mind') return h.category === 'Mind';
    if (selectedFilter === 'Body') return h.category === 'Body';
    return true;
  });

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      
      {/* Top Banner Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-display font-semibold uppercase tracking-wider text-coral">
            {currentDate}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-0.5">
            Your Daily Pulse
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-lavender/70">
            Keep your momentum glowing today
          </p>
        </div>

        {/* Top Summary Stats Bar */}
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm"
          >
            <Clock className="w-4 h-4 text-coral" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 dark:text-lavender/60">Focus</div>
              <div className="text-xs font-bold text-slate-800 dark:text-white">{todayFocusMins} mins</div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-sm"
          >
            <Flame className="w-4 h-4 text-amber" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 dark:text-lavender/60">Streak</div>
              <div className="text-xs font-bold text-slate-800 dark:text-white">{currentStreak} days</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Central Pulse Ring */}
      <PulseRing />

      {/* Habit List Controls & Category Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            Today's Habits
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-lavender">
              {completedCount}/{totalHabits}
            </span>
          </h3>

          {/* Add Habit Mobile Button */}
          <button
            onClick={openAddModal}
            className="sm:hidden text-xs font-semibold text-coral flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            Add Habit
          </button>
        </div>

        {/* Horizontal Scrollable Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0 mr-1" />
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-display font-semibold transition-all whitespace-nowrap ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-coral to-amber text-white shadow-glow-coral'
                  : 'bg-white/60 dark:bg-midnight-card/60 text-slate-600 dark:text-lavender/70 hover:bg-white dark:hover:bg-midnight-card'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Habit Cards Staggered List */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.08,
            },
          },
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {filteredHabits.length > 0 ? (
          filteredHabits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 px-4 rounded-3xl bg-white/40 dark:bg-midnight-card/40 border border-dashed border-lavender/30 dark:border-white/10">
            <Sparkles className="w-8 h-8 text-coral mx-auto mb-2 opacity-60" />
            <p className="font-display font-semibold text-slate-600 dark:text-lavender">
              No habits found for "{selectedFilter}"
            </p>
            <button
              onClick={openAddModal}
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-coral hover:underline"
            >
              <Plus className="w-4 h-4" /> Create a habit now
            </button>
          </div>
        )}
      </motion.div>

    </div>
  );
};
