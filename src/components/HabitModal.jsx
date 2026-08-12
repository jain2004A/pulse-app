import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Trash2, 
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

const AVAILABLE_ICONS = [
  { name: 'Brain', icon: Brain },
  { name: 'Droplets', icon: Droplets },
  { name: 'BookOpen', icon: BookOpen },
  { name: 'Sparkles', icon: Sparkles },
  { name: 'Feather', icon: Feather },
  { name: 'Activity', icon: Activity },
  { name: 'Zap', icon: Zap },
  { name: 'Heart', icon: Heart },
  { name: 'Coffee', icon: Coffee },
  { name: 'Sun', icon: Sun },
  { name: 'Moon', icon: Moon },
  { name: 'Dumbbell', icon: Dumbbell },
  { name: 'Target', icon: Target },
];

const PALETTE = [
  { name: 'Coral', value: '#FF6B6B' },
  { name: 'Amber', value: '#FFB347' },
  { name: 'Mint', value: '#4ECCA3' },
  { name: 'Lavender', value: '#C9C2F0' },
  { name: 'Violet', value: '#9389C9' },
];

const CATEGORIES = ['Mind', 'Body', 'Growth', 'Reflect', 'Work'];
const TIMES_OF_DAY = ['Morning', 'Afternoon', 'Evening', 'All Day'];

export const HabitModal = () => {
  const { isModalOpen, closeModal, saveHabit, deleteHabit, editingHabit } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Mind');
  const [timeOfDay, setTimeOfDay] = useState('Morning');
  const [icon, setIcon] = useState('Brain');
  const [color, setColor] = useState('#FF6B6B');
  const [target, setTarget] = useState('15 mins');

  useEffect(() => {
    if (editingHabit) {
      setTitle(editingHabit.title || '');
      setCategory(editingHabit.category || 'Mind');
      setTimeOfDay(editingHabit.timeOfDay || 'Morning');
      setIcon(editingHabit.icon || 'Brain');
      setColor(editingHabit.color || '#FF6B6B');
      setTarget(editingHabit.target || '15 mins');
    } else {
      setTitle('');
      setCategory('Mind');
      setTimeOfDay('Morning');
      setIcon('Brain');
      setColor('#FF6B6B');
      setTarget('20 mins');
    }
  }, [editingHabit, isModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    saveHabit({
      title,
      category,
      timeOfDay,
      icon,
      color,
      target,
    });
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
          
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
          />

          {/* Slide-Up Sheet / Spring Modal */}
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-midnight-card border border-lavender/20 dark:border-white/10 shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/10">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">
                  {editingHabit ? 'Edit Habit' : 'Create New Habit'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-lavender/70 font-medium">
                  Shape your daily rhythm
                </p>
              </div>

              <button
                onClick={closeModal}
                className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              
              {/* Title Input */}
              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-slate-600 dark:text-lavender mb-2">
                  Habit Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Read 20 pages, 10k Steps..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-midnight/60 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-coral focus:ring-1 focus:ring-coral text-sm transition-all"
                />
              </div>

              {/* Target & Time of Day */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-display font-semibold uppercase tracking-wider text-slate-600 dark:text-lavender mb-2">
                    Target Goal
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 20 mins, 8 glasses"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-midnight/60 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-coral text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-display font-semibold uppercase tracking-wider text-slate-600 dark:text-lavender mb-2">
                    Time of Day
                  </label>
                  <select
                    value={timeOfDay}
                    onChange={(e) => setTimeOfDay(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-midnight/60 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white focus:outline-none focus:border-coral text-sm transition-all"
                  >
                    {TIMES_OF_DAY.map((t) => (
                      <option key={t} value={t} className="bg-white dark:bg-midnight-card text-slate-800 dark:text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category Pills */}
              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-slate-600 dark:text-lavender mb-2">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        category === cat
                          ? 'bg-coral text-white shadow-glow-coral'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-lavender/70 hover:bg-slate-200 dark:hover:bg-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Icon Picker with Playful Hover Bounce */}
              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-slate-600 dark:text-lavender mb-2">
                  Choose Icon
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {AVAILABLE_ICONS.map((item) => {
                    const IconComp = item.icon;
                    const isSelected = icon === item.name;

                    return (
                      <motion.button
                        key={item.name}
                        type="button"
                        whileHover={{ scale: 1.25, y: -3 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIcon(item.name)}
                        className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-coral text-white shadow-glow-coral'
                            : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-lavender/70 hover:text-coral'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Color Tag Picker */}
              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-slate-600 dark:text-lavender mb-2">
                  Color Tag
                </label>
                <div className="flex items-center gap-3">
                  {PALETTE.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setColor(p.value)}
                      style={{ backgroundColor: p.value }}
                      className={`w-9 h-9 rounded-full transition-transform ${
                        color === p.value ? 'scale-125 ring-4 ring-white/30 shadow-lg' : 'hover:scale-110 opacity-70'
                      }`}
                      aria-label={`Select ${p.name}`}
                    />
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                {editingHabit ? (
                  <button
                    type="button"
                    onClick={() => deleteHabit(editingHabit.id)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-rose-500 hover:bg-rose-500/10 text-xs font-semibold transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2.5 rounded-xl text-slate-500 dark:text-lavender hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-coral to-amber text-white font-display font-semibold text-xs shadow-glow-coral"
                  >
                    {editingHabit ? 'Update Habit' : 'Save Habit'}
                  </motion.button>
                </div>
              </div>

            </form>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
