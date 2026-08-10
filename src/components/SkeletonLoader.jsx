import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="w-full space-y-8 animate-pulse">
      {/* HERO SKELETON */}
      <div className="w-full h-80 rounded-[32px] glass-card p-8 border border-white/40 dark:border-white/10 flex flex-col justify-between">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="w-32 h-4 bg-slate-300 dark:bg-slate-800 rounded-full" />
            <div className="w-56 h-8 bg-slate-300 dark:bg-slate-800 rounded-2xl" />
          </div>
          <div className="w-36 h-8 bg-slate-300 dark:bg-slate-800 rounded-full" />
        </div>

        <div className="flex justify-between items-center my-4">
          <div className="space-y-3">
            <div className="w-40 h-20 bg-slate-300 dark:bg-slate-800 rounded-3xl" />
            <div className="w-48 h-6 bg-slate-300 dark:bg-slate-800 rounded-xl" />
          </div>
          <div className="w-32 h-32 bg-slate-300 dark:bg-slate-800 rounded-3xl" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-800">
          <div className="h-14 bg-slate-300 dark:bg-slate-800 rounded-2xl" />
          <div className="h-14 bg-slate-300 dark:bg-slate-800 rounded-2xl" />
          <div className="h-14 bg-slate-300 dark:bg-slate-800 rounded-2xl" />
          <div className="h-14 bg-slate-300 dark:bg-slate-800 rounded-2xl" />
        </div>
      </div>

      {/* HOURLY FORECAST SKELETON */}
      <div className="space-y-3">
        <div className="w-40 h-6 bg-slate-300 dark:bg-slate-800 rounded-lg" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="w-24 h-36 shrink-0 glass-card rounded-2xl bg-slate-300/60 dark:bg-slate-800/60" />
          ))}
        </div>
      </div>

      {/* CHART & DETAILS SKELETON */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-72 glass-card rounded-[28px] bg-slate-300/50 dark:bg-slate-800/50 p-6" />
        <div className="h-72 glass-card rounded-[28px] bg-slate-300/50 dark:bg-slate-800/50 p-6" />
      </div>
    </div>
  );
}
