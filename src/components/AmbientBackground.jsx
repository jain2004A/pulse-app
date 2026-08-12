import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export const AmbientBackground = () => {
  const { theme, completionRatio } = useApp();

  // Determine time of day state
  const timeInfo = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return { label: 'Morning Glow', color: '#FFB347', secondary: '#FF6B6B' };
    if (hour >= 12 && hour < 17) return { label: 'Afternoon Sun', color: '#FF6B6B', secondary: '#4ECCA3' };
    if (hour >= 17 && hour < 21) return { label: 'Dusk Violet', color: '#C9C2F0', secondary: '#FF6B6B' };
    return { label: 'Midnight Indigo', color: '#1B1A3A', secondary: '#C9C2F0' };
  }, []);

  // Calculate heartbeat pulse speed based on completion percentage
  // Higher completion ratio = slightly faster, energetic pulse frequency
  const pulseDuration = 5 - completionRatio * 2; // 5s down to 3s

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base theme background gradient */}
      <div 
        className={`absolute inset-0 transition-colors duration-1000 ${
          isDark 
            ? 'bg-gradient-to-br from-midnight-dark via-midnight to-[#0F0E21]' 
            : 'bg-gradient-to-br from-paper via-[#FAF1E8] to-[#F5E6DA]'
        }`}
      />

      {/* Floating Animated Lava-lamp / Aurora Blobs */}
      <motion.div
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -60, 80, 0],
          scale: [1, 1.25, 0.9, 1],
          opacity: isDark ? [0.35, 0.55, 0.4, 0.35] : [0.2, 0.35, 0.25, 0.2],
        }}
        transition={{
          duration: pulseDuration * 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: `radial-gradient(circle, ${timeInfo.secondary} 0%, rgba(0,0,0,0) 70%)`,
        }}
        className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[90px]"
      />

      <motion.div
        animate={{
          x: [0, -100, 70, 0],
          y: [0, 90, -50, 0],
          scale: [1, 1.15, 1.3, 1],
          opacity: isDark ? [0.3, 0.5, 0.35, 0.3] : [0.18, 0.3, 0.2, 0.18],
        }}
        transition={{
          duration: pulseDuration * 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        style={{
          background: `radial-gradient(circle, ${timeInfo.color} 0%, rgba(0,0,0,0) 70%)`,
        }}
        className="absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full blur-[110px]"
      />

      <motion.div
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -70, 40, 0],
          scale: [1, 1.3, 0.95, 1],
          opacity: isDark ? [0.25, 0.45, 0.3, 0.25] : [0.15, 0.28, 0.18, 0.15],
        }}
        transition={{
          duration: pulseDuration * 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        style={{
          background: `radial-gradient(circle, #4ECCA3 0%, rgba(0,0,0,0) 70%)`,
        }}
        className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] rounded-full blur-[100px]"
      />

      {/* Heartbeat Breathing Center Pulse Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08 + completionRatio * 0.08, 1],
          opacity: isDark ? [0.15, 0.35, 0.15] : [0.1, 0.22, 0.1],
        }}
        transition={{
          duration: pulseDuration,
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-r from-coral/20 via-amber/20 to-lavender/20 blur-[120px] pointer-events-none"
      />

      {/* Subtle Noise / Grid Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? '#FFF' : '#000'} 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }}
      />
    </div>
  );
};
