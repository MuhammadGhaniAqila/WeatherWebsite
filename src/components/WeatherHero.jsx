import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Droplets, Wind, Sun, Eye, Compass } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { convertTemp, convertWindSpeed, getWindDirectionCardinal, getUvCategory } from '../services/weatherApi';

export default function WeatherHero({ cityInfo, current, unit }) {
  if (!current) return null;

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  const tempDisplay = convertTemp(current.temp, unit);
  const feelsLikeDisplay = convertTemp(current.feelsLike, unit);
  const windDisplay = convertWindSpeed(current.windSpeed, unit);
  const windUnit = unit === 'F' ? 'mph' : 'km/h';
  const uvCat = getUvCategory(current.uvIndex);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full rounded-[32px] p-6 sm:p-8 md:p-10 glass-card overflow-hidden border border-white/60 dark:border-white/10 shadow-2xl backdrop-blur-2xl"
    >
      {/* Background Gradient Mesh */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 rounded-full bg-gradient-to-bl from-cyan-400/20 via-sky-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-80 h-80 rounded-full bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between gap-8">
        {/* TOP ROW: CITY & DATE */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-semibold text-sm mb-1 tracking-wide">
              <MapPin className="w-4 h-4 animate-bounce" />
              <span>{cityInfo?.country ? `${cityInfo.country}` : 'Current Location'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              {cityInfo?.name || 'Purwokerto'}
            </h2>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium shadow-sm backdrop-blur-md self-start sm:self-auto">
            <Calendar className="w-4 h-4 text-cyan-500" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* MIDDLE SECTION: MAIN TEMP & ICON */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 py-2">
          {/* Temperature & Condition */}
          <div className="md:col-span-7 flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tight text-slate-900 dark:text-white bg-gradient-to-b from-slate-900 via-slate-800 to-slate-700 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                {tempDisplay}°
              </span>
              <span className="text-3xl font-light text-cyan-500 dark:text-cyan-400 mb-4">
                {unit}
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
                {current.condition}
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400">
                Feels like <span className="font-semibold text-slate-700 dark:text-slate-200">{feelsLikeDisplay}°{unit}</span>
              </p>
            </div>
          </div>

          {/* Weather Icon Illustration */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-cyan-500/10 via-sky-400/5 to-transparent border border-white/30 dark:border-white/10 shadow-inner">
              <div className="absolute inset-0 rounded-3xl bg-cyan-400/20 blur-2xl animate-pulse-glow" />
              <WeatherIcon
                name={current.iconName}
                className="w-28 h-28 sm:w-36 sm:h-36 text-cyan-500 dark:text-cyan-300 drop-shadow-[0_10px_20px_rgba(14,165,233,0.3)] animate-float"
                animated={true}
              />
            </div>
          </div>
        </div>

        {/* BOTTOM METRICS STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
          {/* Humidity */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/80 flex items-center gap-3 backdrop-blur-md">
            <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Humidity</p>
              <p className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">{current.humidity}%</p>
            </div>
          </div>

          {/* Wind */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/80 flex items-center gap-3 backdrop-blur-md">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Wind</p>
              <p className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                {windDisplay} <span className="text-xs font-medium text-slate-500">{windUnit}</span>
              </p>
            </div>
          </div>

          {/* UV Index */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/80 flex items-center gap-3 backdrop-blur-md">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">UV Index</p>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">{current.uvIndex}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${uvCat.color}`}>
                  {uvCat.text}
                </span>
              </div>
            </div>
          </div>

          {/* Visibility */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/80 flex items-center gap-3 backdrop-blur-md">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Visibility</p>
              <p className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">{current.visibility} km</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
