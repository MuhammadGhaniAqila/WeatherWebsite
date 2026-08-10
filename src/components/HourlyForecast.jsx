import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Umbrella } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { convertTemp } from '../services/weatherApi';

export default function HourlyForecast({ hourly = [], unit = 'C' }) {
  if (!hourly || hourly.length === 0) return null;

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-500">
            <Clock className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            Hourly Forecast
          </h3>
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Next 24 Hours
        </span>
      </div>

      {/* HORIZONTAL SCROLL CONTAINER */}
      <div className="relative">
        {/* Scroll Gradient Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-slate-950/20 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-slate-950/20 to-transparent z-10 pointer-events-none" />

        <div className="flex items-center gap-3.5 overflow-x-auto custom-scrollbar py-2 px-1 scroll-smooth">
          {hourly.map((item, index) => {
            const tempVal = convertTemp(item.temp, unit);
            const isNow = index === 0;

            return (
              <motion.div
                key={item.rawTime || index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
                className={`shrink-0 w-24 p-4 rounded-2xl flex flex-col items-center justify-between gap-3 glass-card glass-card-hover border transition-all duration-300 ${
                  isNow
                    ? 'bg-gradient-to-b from-cyan-500/20 to-sky-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'border-white/50 dark:border-white/10'
                }`}
              >
                {/* Time */}
                <span className={`text-xs font-bold ${isNow ? 'text-cyan-500 dark:text-cyan-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  {isNow ? 'Now' : item.time}
                </span>

                {/* Weather Icon */}
                <WeatherIcon
                  name={item.iconName}
                  className={`w-9 h-9 ${isNow ? 'text-cyan-500 dark:text-cyan-300' : 'text-slate-700 dark:text-slate-200'}`}
                  animated={false}
                />

                {/* Temperature */}
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {tempVal}°
                </span>

                {/* Rain Probability Badge */}
                <div className={`flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                  item.rainProb > 20
                    ? 'bg-blue-500/15 text-blue-500 dark:text-blue-400'
                    : 'text-slate-400 dark:text-slate-500 opacity-60'
                }`}>
                  <Umbrella className="w-3 h-3" />
                  <span>{item.rainProb}%</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
