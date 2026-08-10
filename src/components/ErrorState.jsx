import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, SearchX } from 'lucide-react';

export default function ErrorState({ message, onRetry, isNotFound = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-lg mx-auto my-12 p-8 sm:p-10 rounded-[32px] glass-card text-center border border-rose-500/20 dark:border-rose-500/30 shadow-2xl space-y-6"
    >
      <div className="w-16 h-16 mx-auto rounded-3xl bg-rose-500/10 text-rose-500 flex items-center justify-center shadow-inner">
        {isNotFound ? <SearchX className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-black text-slate-900 dark:text-white">
          {isNotFound ? "Hmm... we couldn't find that city." : "Unable to fetch weather data."}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          {message || (isNotFound ? "Try searching for another location or city name." : "Please check your connection and try again.")}
        </p>
      </div>

      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-200"
      >
        <RefreshCw className="w-4 h-4" />
        <span>Try Again</span>
      </button>
    </motion.div>
  );
}
