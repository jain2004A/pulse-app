import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Volume2, VolumeX, Flame, Sparkles, CloudRain, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundPlayer } from '../utils/SoundPlayer';

const MODES = [
  { id: 'focus', label: 'Deep Focus', mins: 25, color: '#FF6B6B' },
  { id: 'shortBreak', label: 'Short Rest', mins: 5, color: '#4ECCA3' },
  { id: 'longBreak', label: 'Recharge', mins: 15, color: '#FFB347' },
];

export const FocusTimer = () => {
  const { addFocusMinutes } = useApp();
  const [activeMode, setActiveMode] = useState(MODES[0]);
  const [timeLeft, setTimeLeft] = useState(MODES[0].mins * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundMode, setSoundMode] = useState('off'); // 'off', 'rain', 'binaural'

  const timerRef = useRef(null);

  // Handle countdown
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            soundPlayer.stop();
            setSoundMode('off');
            
            // If completed a focus session, add focus mins
            if (activeMode.id === 'focus') {
              addFocusMinutes(activeMode.mins);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, activeMode]);

  // Switch timer modes
  const handleModeSwitch = (mode) => {
    setActiveMode(mode);
    setTimeLeft(mode.mins * 60);
    setIsRunning(false);
  };

  const togglePlay = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(activeMode.mins * 60);
  };

  // Sound toggle
  const cycleSound = () => {
    if (soundMode === 'off') {
      soundPlayer.playRain();
      setSoundMode('rain');
    } else if (soundMode === 'rain') {
      soundPlayer.playBinaural();
      setSoundMode('binaural');
    } else {
      soundPlayer.stop();
      setSoundMode('off');
    }
  };

  // Time calculations
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const minStr = String(minutes).padStart(2, '0');
  const secStr = String(seconds).padStart(2, '0');

  // Dynamic pace calculation for aurora drift (speeds up in final 60s)
  const isUrgent = timeLeft > 0 && timeLeft <= 60;
  const driftSpeed = isRunning ? (isUrgent ? 2 : 6) : 12;

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 py-8 pb-32 overflow-hidden">
      
      {/* Drifting Ambient Lava-lamp Aurora Mesh during active timer */}
      <motion.div
        animate={{
          scale: isRunning ? [1, 1.25, 0.95, 1] : [1, 1.05, 1],
          rotate: isRunning ? [0, 90, 180, 360] : 0,
          opacity: isRunning ? [0.4, 0.7, 0.4] : 0.25,
        }}
        transition={{
          duration: driftSpeed,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: `radial-gradient(circle, ${activeMode.color} 0%, rgba(201, 194, 240, 0.2) 50%, rgba(0,0,0,0) 80%)`,
        }}
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
      />

      {/* Mode Switcher Buttons */}
      <div className="z-10 flex items-center gap-2 p-1.5 rounded-full bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 shadow-lg mb-8">
        {MODES.map((mode) => {
          const isActive = activeMode.id === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => handleModeSwitch(mode)}
              className="relative px-5 py-2 rounded-full text-xs font-display font-bold transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="activeModePill"
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  style={{ backgroundColor: mode.color }}
                  className="absolute inset-0 rounded-full shadow-md"
                />
              )}
              <span className={`relative z-10 ${isActive ? 'text-white' : 'text-slate-600 dark:text-lavender'}`}>
                {mode.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Timer Display Container */}
      <div className="z-10 flex flex-col items-center justify-center my-6">
        
        {/* Animated Sliding Digit Display */}
        <div className="flex items-center text-7xl sm:text-9xl font-display font-black text-slate-800 dark:text-white tracking-tighter drop-shadow-2xl font-mono">
          
          {/* Minutes Digits */}
          <div className="flex overflow-hidden h-24 sm:h-36 items-center">
            {minStr.split('').map((char, index) => (
              <AnimatePresence mode="popLayout" key={`min-${index}-${char}`}>
                <motion.span
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              </AnimatePresence>
            ))}
          </div>

          <span className="text-coral mx-2 animate-pulse">:</span>

          {/* Seconds Digits */}
          <div className="flex overflow-hidden h-24 sm:h-36 items-center">
            {secStr.split('').map((char, index) => (
              <AnimatePresence mode="popLayout" key={`sec-${index}-${char}`}>
                <motion.span
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className="inline-block text-coral dark:text-coral-glow"
                >
                  {char}
                </motion.span>
              </AnimatePresence>
            ))}
          </div>

        </div>

        {/* Ambient Sound Mode Badge */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={cycleSound}
          className="mt-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-midnight-card/60 border border-lavender/20 dark:border-white/10 text-slate-700 dark:text-lavender text-xs font-semibold shadow-sm hover:border-coral transition-colors"
        >
          {soundMode === 'off' && <VolumeX className="w-4 h-4 text-slate-400" />}
          {soundMode === 'rain' && <CloudRain className="w-4 h-4 text-sky-400 animate-pulse" />}
          {soundMode === 'binaural' && <Zap className="w-4 h-4 text-amber animate-bounce" />}
          
          <span>
            {soundMode === 'off' && 'Sound: Silent'}
            {soundMode === 'rain' && 'Sound: Rain Synth'}
            {soundMode === 'binaural' && 'Sound: 40Hz Binaural'}
          </span>
        </motion.button>
      </div>

      {/* Main Control Actions */}
      <div className="z-10 flex items-center gap-6 mt-4">
        
        {/* Reset Button */}
        <motion.button
          whileHover={{ scale: 1.15, rotate: -45 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleReset}
          className="p-3.5 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 text-slate-600 dark:text-lavender hover:text-coral transition-colors shadow-sm"
          aria-label="Reset timer"
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>

        {/* Play/Pause Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={togglePlay}
          style={{ backgroundColor: activeMode.color }}
          className="flex items-center gap-3 px-8 py-4 rounded-3xl text-white font-display font-extrabold text-lg shadow-2xl shadow-coral/40"
        >
          {isRunning ? (
            <>
              <Pause className="w-6 h-6 fill-white" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6 fill-white ml-0.5" />
              <span>Begin Focus</span>
            </>
          )}
        </motion.button>

        {/* Skip Button */}
        <motion.button
          whileHover={{ scale: 1.15, x: 3 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleReset}
          className="p-3.5 rounded-2xl bg-white/70 dark:bg-midnight-card/80 border border-lavender/20 dark:border-white/10 text-slate-600 dark:text-lavender hover:text-coral transition-colors shadow-sm"
          aria-label="Skip timer"
        >
          <SkipForward className="w-5 h-5" />
        </motion.button>

      </div>

    </div>
  );
};
