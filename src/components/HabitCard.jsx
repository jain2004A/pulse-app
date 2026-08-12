import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  Flame, 
  Edit3, 
  Brain, 
  Droplets, 
  BookOpen, 
  Sparkles, 
  Feather, 
  Activity, 
  Zap, 
  Heart, 
  Coffee, 
  Sun, 
  Moon, 
  Dumbbell, 
  Target
} from 'lucide-react';
import { useApp } from '../context/AppContext';

// Icon mapping dictionary
const ICON_MAP = {
  Brain,
  Droplets,
  BookOpen,
  Sparkles,
  Feather,
  Activity,
  Zap,
  Heart,
  Coffee,
  Sun,
  Moon,
  Dumbbell,
  Target
};

export const HabitCard = ({ habit }) => {
  const { toggleHabit, openEditModal } = useApp();
  const [isFlipping, setIsFlipping] = useState(false);

  const IconComponent = ICON_MAP[habit.icon] || Target;

  const handleToggle = (e) => {
    e.stopPropagation();
    setIsFlipping(true);
    toggleHabit(habit.id);
    setTimeout(() => setIsFlipping(false), 500);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`relative group rounded-2xl p-5 overflow-hidden transition-all duration-300 shadow-lg ${
        habit.completed
          ? 'bg-gradient-to-br from-mint/20 via-midnight-card/90 to-midnight-dark border border-mint/40 shadow-glow-mint'
          : 'bg-white/80 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 hover:border-coral/40 dark:hover:border-coral/40'
      }`}
    >
      {/* Morphing Glow Backdrop on Completion */}
      <AnimatePresence>
        {habit.completed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-mint/20 blur-xl pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex items-center justify-between gap-4">
        
        {/* Left Side: Icon & Title */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          
          {/* Animated Icon Tag */}
          <motion.div
            animate={isFlipping ? { rotateY: 180, scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5 }}
            style={{ backgroundColor: habit.completed ? '#4ECCA3' : habit.color }}
            className="flex items-center justify-center w-12 h-12 rounded-2xl text-white shadow-md flex-shrink-0"
          >
            {habit.completed ? (
              <Check className="w-6 h-6 stroke-[3]" />
            ) : (
              <IconComponent className="w-6 h-6" />
            )}
          </motion.div>

          {/* Title & Metadata */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-lavender">
                {habit.category}
              </span>
              <span className="text-[10px] font-medium text-slate-400 dark:text-lavender/60">
                • {habit.timeOfDay}
              </span>
            </div>

            <h3 className={`font-display text-base font-bold truncate transition-colors ${
              habit.completed 
                ? 'text-slate-500 dark:text-slate-300 line-through opacity-80' 
                : 'text-slate-800 dark:text-white'
            }`}>
              {habit.title}
            </h3>

            <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-lavender/70">
              <span className="font-medium">{habit.target}</span>
              <span className="flex items-center gap-1 font-semibold text-amber-500 dark:text-amber">
                <Flame className="w-3.5 h-3.5 fill-amber" />
                {habit.streak}d streak
              </span>
            </div>
          </div>

        </div>

        {/* Right Side Action Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Edit Habit Button */}
          <button
            onClick={() => openEditModal(habit)}
            className="p-2 rounded-xl text-slate-400 dark:text-lavender/50 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
            aria-label="Edit habit"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          {/* Satisfying Flip / Check Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.88 }}
            onClick={handleToggle}
            className={`flex items-center justify-center w-11 h-11 rounded-2xl border transition-all duration-300 ${
              habit.completed
                ? 'bg-mint text-midnight-dark border-mint shadow-glow-mint font-bold'
                : 'border-slate-300 dark:border-white/20 text-slate-400 hover:border-coral hover:text-coral hover:bg-coral/10'
            }`}
          >
            <AnimatePresence mode="wait">
              {habit.completed ? (
                <motion.div
                  key="checked"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 90 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Check className="w-6 h-6 stroke-[3]" />
                </motion.div>
              ) : (
                <motion.div
                  key="unchecked"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="w-4 h-4 rounded-full border-2 border-current"
                />
              )}
            </AnimatePresence>
          </motion.button>

        </div>

      </div>
    </motion.div>
  );
};
