import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Atmosphere from './components/Atmosphere';
import WeatherHero from './components/WeatherHero';
import HourlyForecast from './components/HourlyForecast';
import TemperatureChart from './components/TemperatureChart';
import DailyForecast from './components/DailyForecast';
import WeatherDetails from './components/WeatherDetails';
import WeatherMood from './components/WeatherMood';
import Recommendations from './components/Recommendations';
import SkeletonLoader from './components/SkeletonLoader';
import ErrorState from './components/ErrorState';
import Toast from './components/Toast';

import {
  fetchWeatherData,
  reverseGeocode,
  DEFAULT_LOCATION
} from './services/weatherApi';

export default function App() {
  const [cityInfo, setCityInfo] = useState(DEFAULT_LOCATION);
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  const [isDark, setIsDark] = useState(true);
  const [toast, setToast] = useState(null);

  // Show temporary toast message
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Theme switcher handler
  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    showToast(`Switched to ${nextDark ? 'Dark' : 'Light'} mode`, 'info');
  };

  // Unit switcher handler (°C / °F)
  const handleToggleUnit = () => {
    const nextUnit = unit === 'C' ? 'F' : 'C';
    setUnit(nextUnit);
    showToast(`Displaying temperatures in °${nextUnit}`, 'info');
  };

  // Load weather data for city
  const loadWeather = useCallback(async (location) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(location.latitude, location.longitude);
      setWeatherData(data);
      setCityInfo(location);
    } catch (err) {
      console.error('Failed to load weather:', err);
      setError(err.message || 'Unable to fetch weather data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadWeather(DEFAULT_LOCATION);
  }, [loadWeather]);

  // Handle city selection from search
  const handleSelectCity = (city) => {
    loadWeather(city);
    showToast(`Weather updated for ${city.name}`, 'success');
  };

  // Handle current location request
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser', 'error');
      return;
    }

    setIsLoading(true);
    showToast('Detecting your location...', 'info');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const loc = await reverseGeocode(latitude, longitude);
        loadWeather(loc);
        showToast(`Location detected: ${loc.name}`, 'success');
      },
      (err) => {
        console.warn('Geolocation error:', err);
        showToast('Unable to retrieve location. Using default city.', 'error');
        setIsLoading(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100 selection:bg-cyan-500 selection:text-white font-sans transition-colors duration-500 overflow-x-hidden">
      {/* Dynamic Background Atmosphere */}
      <Atmosphere
        atmosphere={weatherData?.current?.atmosphere || 'clear'}
        isDay={weatherData?.current?.isDay ?? 1}
        isDark={isDark}
      />

      {/* Main Header / Navbar */}
      <Header
        currentCity={cityInfo}
        onSelectCity={handleSelectCity}
        onUseCurrentLocation={handleUseCurrentLocation}
        unit={unit}
        onToggleUnit={handleToggleUnit}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        isLoading={isLoading}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8">
        {isLoading ? (
          <SkeletonLoader />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => loadWeather(cityInfo)}
            isNotFound={error.toLowerCase().includes('find') || error.toLowerCase().includes('city')}
          />
        ) : weatherData ? (
          <div className="space-y-8">
            {/* HERO SECTION */}
            <WeatherHero
              cityInfo={cityInfo}
              current={weatherData.current}
              unit={unit}
            />

            {/* HOURLY FORECAST */}
            <HourlyForecast
              hourly={weatherData.hourly}
              unit={unit}
            />

            {/* TWO COLUMN GRID: CHART & 7-DAY FORECAST */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT COLUMN: TEMPERATURE CHART & WEATHER DETAILS */}
              <div className="lg:col-span-7 space-y-8">
                <TemperatureChart
                  hourly={weatherData.hourly}
                  unit={unit}
                />
                <WeatherDetails
                  current={weatherData.current}
                  unit={unit}
                />
              </div>

              {/* RIGHT COLUMN: 7-DAY FORECAST */}
              <div className="lg:col-span-5 space-y-8">
                <DailyForecast
                  daily={weatherData.daily}
                  unit={unit}
                />
              </div>
            </div>

            {/* WEATHER MOOD & RECOMMENDATIONS */}
            <div className="space-y-8 pt-4">
              <WeatherMood
                mood={weatherData.current?.mood}
              />
              <Recommendations
                initialRecommendations={weatherData.current?.mood?.recommendations}
              />
            </div>
          </div>
        ) : null}
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-8 border-t border-slate-200/40 dark:border-slate-800/40 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} AERIS — Personal Weather Experience</p>
          <p className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="text-cyan-500 dark:text-cyan-400 font-bold">Open-Meteo API</span>
          </p>
        </div>
      </footer>

      {/* TOAST NOTIFICATION */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
