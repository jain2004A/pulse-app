import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { AmbientBackground } from './components/AmbientBackground';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { HabitModal } from './components/HabitModal';
import { Dashboard } from './pages/Dashboard';
import { FocusTimer } from './pages/FocusTimer';
import { WeeklyInsights } from './pages/WeeklyInsights';

const pageVariants = {
  initial: { opacity: 0, y: 16, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16, scale: 0.98 },
};

const pageTransition = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.7,
};

const MainContent = () => {
  const { activeTab } = useApp();

  return (
    <div className="relative min-h-screen flex flex-col z-10 text-slate-800 dark:text-slate-100">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto pt-2 sm:pt-4">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <Dashboard />
            </motion.div>
          )}

          {activeTab === 'timer' && (
            <motion.div
              key="timer"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <FocusTimer />
            </motion.div>
          )}

          {activeTab === 'insights' && (
            <motion.div
              key="insights"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <WeeklyInsights />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Navigation />
      <HabitModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="relative min-h-screen selection:bg-coral selection:text-white font-sans">
        <AmbientBackground />
        <MainContent />
      </div>
    </AppProvider>
  );
}
