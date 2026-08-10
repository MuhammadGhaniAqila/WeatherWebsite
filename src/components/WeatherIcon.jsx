import React from 'react';
import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudRainWind,
  CloudLightning,
  CloudFog,
  Snowflake,
  Wind,
  Droplets
} from 'lucide-react';

const iconMap = {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudRainWind,
  CloudLightning,
  CloudFog,
  Snowflake,
  Wind,
  Droplets
};

export default function WeatherIcon({ name, className = "w-8 h-8", animated = true }) {
  const IconComponent = iconMap[name] || Sun;

  return (
    <div className={`relative inline-flex items-center justify-center ${animated ? 'transition-transform duration-300 hover:scale-110' : ''}`}>
      <IconComponent className={className} />
    </div>
  );
}
