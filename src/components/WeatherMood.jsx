import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, HeartHandshake } from 'lucide-react';

export default function WeatherMood({ mood }) {
  if (!mood) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="relative w-full rounded-[28px] p-6 sm:p-7 glass-card overflow-hidden border border-white/60 dark:border-white/10 shadow-xl"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-bl from-cyan-400/15 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-sky-400 text-white shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Today's Weather Mood
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Personalized Vibe</p>
            </div>
          </div>
          <span className={`text-xs font-extrabold px-3 py-1 rounded-full text-white bg-gradient-to-r ${mood.badgeColor} shadow-md uppercase tracking-wider`}>
            {mood.category}
          </span>
        </div>

        {/* MOOD CONTENT */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/80 backdrop-blur-md space-y-2">
          <h4 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            "{mood.title}"
          </h4>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            {mood.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
