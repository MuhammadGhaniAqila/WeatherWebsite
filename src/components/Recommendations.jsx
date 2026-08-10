import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCw,
  Compass,
  Footprints,
  Coffee,
  Camera,
  Activity,
  Trees,
  Sparkles,
  Music,
  BookOpen,
  Laptop,
  CupSoda,
  Film,
  CloudRain,
  Gamepad2,
  PenTool,
  Home,
  Tv,
  Headphones,
  Soup
} from 'lucide-react';

const iconComponentMap = {
  Footprints,
  Coffee,
  Camera,
  Activity,
  Trees,
  Sparkles,
  Music,
  BookOpen,
  Laptop,
  CupSoda,
  Film,
  CloudRain,
  Gamepad2,
  PenTool,
  Home,
  Tv,
  Headphones,
  Soup
};

export default function Recommendations({ initialRecommendations = [] }) {
  const [items, setItems] = useState(initialRecommendations);
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    setItems(initialRecommendations);
  }, [initialRecommendations]);

  const handleRefresh = () => {
    setIsRotating(true);
    setTimeout(() => {
      // Shuffle array randomly
      const shuffled = [...items].sort(() => Math.random() - 0.5);
      setItems(shuffled);
      setIsRotating(false);
    }, 300);
  };

  if (!items || items.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="w-full space-y-4"
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-500">
            <Compass className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            Mood Recommendations
          </h3>
        </div>

        <button
          onClick={handleRefresh}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/50 dark:bg-slate-900/50 hover:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200/50 dark:border-slate-800 transition-all shadow-sm"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin text-cyan-500' : ''}`} />
          <span>Refresh recommendations</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
        <AnimatePresence mode="popLayout">
          {items.slice(0, 6).map((item) => {
            const IconComponent = iconComponentMap[item.icon] || Sparkles;

            return (
              <motion.div
                key={item.id + item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="p-4 rounded-2xl glass-card glass-card-hover border border-white/60 dark:border-white/10 flex items-start gap-3.5 shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      {item.title}
                    </h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
