import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const AppContext = createContext();

const INITIAL_HABITS = [
  {
    id: 'h-1',
    title: 'Deep Work Session',
    category: 'Mind',
    timeOfDay: 'Morning',
    icon: 'Brain',
    color: '#FF6B6B', // Coral
    target: '45 mins',
    completed: true,
    streak: 5,
  },
  {
    id: 'h-2',
    title: 'Hydrate 2L Water',
    category: 'Body',
    timeOfDay: 'All Day',
    icon: 'Droplets',
    color: '#4ECCA3', // Mint
    target: '8 glasses',
    completed: true,
    streak: 12,
  },
  {
    id: 'h-3',
    title: 'Read 20 Pages',
    category: 'Growth',
    timeOfDay: 'Afternoon',
    icon: 'BookOpen',
    color: '#FFB347', // Amber
    target: '20 pgs',
    completed: false,
    streak: 4,
  },
  {
    id: 'h-4',
    title: 'Morning Meditation',
    category: 'Mind',
    timeOfDay: 'Morning',
    icon: 'Sparkles',
    color: '#C9C2F0', // Lavender
    target: '15 mins',
    completed: true,
    streak: 8,
  },
  {
    id: 'h-5',
    title: 'Evening Journaling',
    category: 'Reflect',
    timeOfDay: 'Evening',
    icon: 'Feather',
    color: '#FF6B6B', // Coral
    target: '1 entry',
    completed: false,
    streak: 3,
  },
  {
    id: 'h-6',
    title: '10,000 Daily Steps',
    category: 'Body',
    timeOfDay: 'All Day',
    icon: 'Activity',
    color: '#4ECCA3', // Mint
    target: '10k steps',
    completed: false,
    streak: 6,
  }
];

const INITIAL_WEEKLY_DATA = [
  { day: 'Mon', habitsCompleted: 4, totalHabits: 6, focusMins: 90 },
  { day: 'Tue', habitsCompleted: 5, totalHabits: 6, focusMins: 110 },
  { day: 'Wed', habitsCompleted: 6, totalHabits: 6, focusMins: 135 },
  { day: 'Thu', habitsCompleted: 3, totalHabits: 6, focusMins: 60 },
  { day: 'Fri', habitsCompleted: 5, totalHabits: 6, focusMins: 120 },
  { day: 'Sat', habitsCompleted: 4, totalHabits: 6, focusMins: 75 },
  { day: 'Sun', habitsCompleted: 3, totalHabits: 6, focusMins: 50 },
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTabState] = useState('dashboard');
  const [prevTab, setPrevTab] = useState('dashboard');
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [weeklyData, setWeeklyData] = useState(INITIAL_WEEKLY_DATA);
  const [todayFocusMins, setTodayFocusMins] = useState(45);

  // Smooth tab setter with auto top scroll
  const setActiveTab = (tabId) => {
    setPrevTab(activeTab);
    setActiveTabState(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync dark class on HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Calculate completed habits count
  const completedCount = habits.filter((h) => h.completed).length;
  const totalHabits = habits.length;
  const completionRatio = totalHabits > 0 ? completedCount / totalHabits : 0;

  const currentStreak = 7;

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id === id) {
          const willComplete = !habit.completed;
          
          if (willComplete) {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.7 },
              colors: ['#FF6B6B', '#FFB347', '#4ECCA3', '#C9C2F0'],
            });
          }

          return {
            ...habit,
            completed: willComplete,
            streak: willComplete ? habit.streak + 1 : Math.max(0, habit.streak - 1),
          };
        }
        return habit;
      })
    );
  };

  const saveHabit = (habitData) => {
    if (editingHabit) {
      setHabits((prev) =>
        prev.map((h) => (h.id === editingHabit.id ? { ...h, ...habitData } : h))
      );
    } else {
      const newHabit = {
        id: `h-${Date.now()}`,
        ...habitData,
        completed: false,
        streak: 0,
      };
      setHabits((prev) => [...prev, newHabit]);
    }
    closeModal();
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    closeModal();
  };

  const openAddModal = () => {
    setEditingHabit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingHabit(null);
  };

  const addFocusMinutes = (mins) => {
    setTodayFocusMins((prev) => prev + mins);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        activeTab,
        prevTab,
        setActiveTab,
        habits,
        completedCount,
        totalHabits,
        completionRatio,
        currentStreak,
        toggleHabit,
        saveHabit,
        deleteHabit,
        isModalOpen,
        openAddModal,
        openEditModal,
        closeModal,
        editingHabit,
        weeklyData,
        todayFocusMins,
        addFocusMinutes,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
