import React from 'react';
import { motion } from 'framer-motion';
import {
  Droplets,
  Wind,
  Compass,
  Gauge,
  Eye,
  Sun,
  Sunrise,
  Sunset,
  Layers
} from 'lucide-react';
import { convertWindSpeed, getWindDirectionCardinal, getUvCategory } from '../services/weatherApi';

export default function WeatherDetails({ current, unit = 'C' }) {
  if (!current) return null;

  const windSpeedDisplay = convertWindSpeed(current.windSpeed, unit);
  const windUnit = unit === 'F' ? 'mph' : 'km/h';
  const windDirCardinal = getWindDirectionCardinal(current.windDirection);
  const uvCat = getUvCategory(current.uvIndex);

  const detailCards = [
    {
      id: 'humidity',
      title: 'Humidity',
      value: `${current.humidity}%`,
      subtitle: current.humidity > 70 ? 'High moisture' : current.humidity > 40 ? 'Comfortable' : 'Dry air',
      icon: Droplets,
      iconColor: 'text-sky-500 bg-sky-500/10'
    },
    {
      id: 'wind',
      title: 'Wind & Direction',
      value: `${windSpeedDisplay} ${windUnit}`,
      subtitle: `${windDirCardinal} (${current.windDirection}°)`,
      icon: Wind,
      iconColor: 'text-cyan-500 bg-cyan-500/10'
    },
    {
      id: 'pressure',
      title: 'Pressure',
      value: `${current.pressure} hPa`,
      subtitle: current.pressure > 1013 ? 'High pressure' : 'Standard atmospheric',
      icon: Gauge,
      iconColor: 'text-emerald-500 bg-emerald-500/10'
    },
    {
      id: 'visibility',
      title: 'Visibility',
      value: `${current.visibility} km`,
      subtitle: current.visibility >= 10 ? 'Clear view' : 'Reduced visibility',
      icon: Eye,
      iconColor: 'text-indigo-500 bg-indigo-500/10'
    },
    {
      id: 'uv',
      title: 'UV Index',
      value: `${current.uvIndex}`,
      subtitle: uvCat.text,
      badgeColor: uvCat.color,
      icon: Sun,
      iconColor: 'text-amber-500 bg-amber-500/10'
    },
    {
      id: 'sun',
      title: 'Sun Cycle',
      value: `${current.sunrise} / ${current.sunset}`,
      subtitle: 'Sunrise / Sunset',
      icon: Sunrise,
      iconColor: 'text-orange-500 bg-orange-500/10'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="w-full space-y-4"
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-500">
            <Layers className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            Weather Details
          </h3>
        </div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Comprehensive Metrics
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {detailCards.map((card, idx) => {
          const IconComp = card.icon;

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="p-4 sm:p-5 rounded-2xl glass-card glass-card-hover border border-white/60 dark:border-white/10 flex flex-col justify-between gap-3 shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {card.title}
                </span>
                <div className={`p-2 rounded-xl ${card.iconColor}`}>
                  <IconComp className="w-4 h-4" />
                </div>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {card.value}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  {card.badgeColor ? (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${card.badgeColor}`}>
                      {card.subtitle}
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      {card.subtitle}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
