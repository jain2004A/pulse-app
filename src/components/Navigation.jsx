import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Timer, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'timer', label: 'Focus Timer', icon: Timer },
  { id: 'insights', label: 'Insights', icon: BarChart3 },
];

export const Navigation = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <>
      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 z-40">
        <div className="glass-panel rounded-2xl p-2 shadow-2xl flex items-center justify-around border border-white/10 dark:border-white/10 bg-midnight-card/90 backdrop-blur-xl">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.92 }}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center py-2 px-5 rounded-xl transition-colors cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-gradient-to-r from-coral/20 to-amber/20 dark:from-coral/30 dark:to-amber/30 rounded-xl border border-coral/30"
                  />
                )}
                <Icon
                  className={`w-5 h-5 z-10 transition-transform duration-300 ${
                    isActive ? 'text-coral scale-110' : 'text-slate-400 dark:text-lavender/60'
                  }`}
                />
                <span
                  className={`text-[10px] font-display font-semibold mt-1 z-10 transition-colors duration-200 ${
                    isActive ? 'text-coral dark:text-white' : 'text-slate-400 dark:text-lavender/60'
                  }`}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* DESKTOP FLOATING TAB PILL NAVIGATION */}
      <aside className="hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div className="glass-panel px-3 py-2 rounded-full shadow-2xl flex items-center gap-2 border border-white/15 bg-white/80 dark:bg-midnight-card/90 backdrop-blur-2xl">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-display font-semibold transition-all duration-300 group cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPillDesktop"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-gradient-to-r from-coral to-amber shadow-glow-coral rounded-full"
                  />
                )}
                <Icon
                  className={`w-4 h-4 z-10 transition-transform duration-300 ${
                    isActive ? 'text-white scale-110' : 'text-slate-600 dark:text-lavender group-hover:scale-110'
                  }`}
                />
                <span
                  className={`z-10 transition-colors duration-200 ${
                    isActive ? 'text-white font-bold' : 'text-slate-600 dark:text-lavender/80 group-hover:text-coral dark:group-hover:text-white'
                  }`}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </aside>
    </>
  );
};
