import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Thermometer } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import { convertTemp } from '../services/weatherApi';

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-3.5 rounded-2xl glass-panel border border-white/40 dark:border-white/10 shadow-xl backdrop-blur-xl text-xs font-sans space-y-1">
        <p className="font-bold text-slate-800 dark:text-slate-100">{data.time}</p>
        <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm">
          <Thermometer className="w-4 h-4" />
          <span>{data.displayTemp}°{unit}</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{data.condition}</p>
        {data.rainProb > 0 && (
          <p className="text-blue-500 font-semibold">🌧️ {data.rainProb}% rain chance</p>
        )}
      </div>
    );
  }
  return null;
};

export default function TemperatureChart({ hourly = [], unit = 'C' }) {
  if (!hourly || hourly.length === 0) return null;

  // Prepare data with unit conversions for chart rendering
  const chartData = hourly.slice(0, 16).map(item => ({
    time: item.time,
    displayTemp: convertTemp(item.temp, unit),
    condition: item.condition,
    rainProb: item.rainProb
  }));

  const temps = chartData.map(d => d.displayTemp);
  const minTemp = Math.min(...temps) - 2;
  const maxTemp = Math.max(...temps) + 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full rounded-[28px] p-6 glass-card border border-white/60 dark:border-white/10 shadow-xl space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Temperature Trend
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Hourly progression</p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold border border-cyan-500/20">
          24h Dynamics
        </div>
      </div>

      {/* RECHARTS AREA CHART */}
      <div className="w-full h-56 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="time"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />

            <YAxis
              domain={[minTemp, maxTemp]}
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              unit="°"
            />

            <Tooltip content={<CustomTooltip unit={unit} />} />

            <Area
              type="monotone"
              dataKey="displayTemp"
              stroke="#06b6d4"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#tempGradient)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
