import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Umbrella } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { convertTemp } from '../services/weatherApi';

export default function DailyForecast({ daily = [], unit = 'C' }) {
  if (!daily || daily.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full space-y-4"
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-500">
            <Calendar className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            7-Day Forecast
          </h3>
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Weekly Outlook
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {daily.map((item, index) => {
          const maxT = convertTemp(item.maxTemp, unit);
          const minT = convertTemp(item.minTemp, unit);
          const isToday = index === 0;

          return (
            <motion.div
              key={item.day + index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`p-4 rounded-2xl glass-card glass-card-hover flex items-center justify-between gap-4 border transition-all ${
                isToday
                  ? 'bg-gradient-to-r from-cyan-500/10 via-sky-500/5 to-transparent border-cyan-500/40'
                  : 'border-white/50 dark:border-white/10'
              }`}
            >
              {/* Day & Date */}
              <div className="w-28 sm:w-36 shrink-0">
                <p className={`font-bold text-sm sm:text-base ${isToday ? 'text-cyan-500 dark:text-cyan-400' : 'text-slate-800 dark:text-slate-100'}`}>
                  {item.day}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.fullDate}</p>
              </div>

              {/* Weather Condition & Icon */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <WeatherIcon name={item.iconName} className="w-7 h-7 text-cyan-500 shrink-0" animated={false} />
                <span className="hidden sm:inline-block text-xs font-semibold text-slate-600 dark:text-slate-300 truncate">
                  {item.condition}
                </span>
              </div>

              {/* Rain Probability Bar */}
              <div className="hidden md:flex items-center gap-2 w-32 shrink-0">
                <Umbrella className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <div className="w-full bg-slate-200/70 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.rainProb}%` }}
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 w-8 text-right">
                  {item.rainProb}%
                </span>
              </div>

              {/* Min & Max Temperatures */}
              <div className="flex items-center justify-end gap-3 shrink-0 text-sm sm:text-base">
                <span className="font-extrabold text-slate-900 dark:text-white w-10 text-right">
                  {maxT}°
                </span>
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 w-10 text-right">
                  {minT}°
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
