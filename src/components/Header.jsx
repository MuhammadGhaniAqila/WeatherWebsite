import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Sun, Moon, X, Loader2, Sparkles } from 'lucide-react';
import { searchCities } from '../services/weatherApi';

export default function Header({
  currentCity,
  onSelectCity,
  onUseCurrentLocation,
  unit,
  onToggleUnit,
  isDark,
  onToggleTheme,
  isLoading
}) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Debounced city search
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      const results = await searchCities(query);
      setSuggestions(results);
      setIsSearching(false);
      setIsOpen(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    onSelectCity(city);
    setQuery('');
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* BRAND LOGO */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-sky-400 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 dark:from-white dark:via-sky-200 dark:to-cyan-400 bg-clip-text text-transparent">
              AERIS
            </h1>
            <p className="hidden sm:block text-[11px] font-medium text-slate-500 dark:text-slate-400 -mt-1 tracking-wider uppercase">
              Personal Weather
            </p>
          </div>
        </div>

        {/* SEARCH & ACTIONS */}
        <div className="flex items-center gap-3 md:gap-4 flex-1 justify-end">
          {/* SEARCH CITY INPUT */}
          <div className="relative flex-1 max-w-xs sm:max-w-md" ref={dropdownRef}>
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => query.length >= 2 && setIsOpen(true)}
                placeholder="Search city..."
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-full bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition-all duration-200 shadow-inner"
                aria-label="Search city"
              />
              {isSearching ? (
                <Loader2 className="absolute right-3.5 w-4 h-4 text-cyan-500 animate-spin" />
              ) : query ? (
                <button
                  onClick={handleClear}
                  className="absolute right-3.5 p-0.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : null}
            </div>

            {/* AUTOCOMPLETE DROPDOWN */}
            <AnimatePresence>
              {isOpen && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-2 py-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 max-h-72 overflow-y-auto custom-scrollbar"
                >
                  {suggestions.map((city) => (
                    <button
                      key={city.id}
                      onClick={() => handleSelect(city)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-cyan-500/10 dark:hover:bg-cyan-500/15 flex items-center justify-between group transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-4 h-4 text-cyan-500 group-hover:scale-110 transition-transform" />
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                            {city.name}
                          </span>
                          <span className="text-xs text-slate-400 dark:text-slate-500 ml-1.5">
                            {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LOCATION BUTTON */}
          <button
            onClick={onUseCurrentLocation}
            disabled={isLoading}
            className="p-2.5 rounded-full bg-slate-100/80 dark:bg-slate-900/80 hover:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 border border-slate-200/80 dark:border-slate-800 transition-all duration-200 group relative"
            title="Use current location"
            aria-label="Use current location"
          >
            <MapPin className={`w-4 h-4 ${isLoading ? 'animate-bounce text-cyan-500' : 'group-hover:scale-110'} transition-transform`} />
          </button>

          {/* UNIT TOGGLE (°C / °F) */}
          <div className="flex items-center p-1 rounded-full bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
            <button
              onClick={() => unit !== 'C' && onToggleUnit()}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                unit === 'C'
                  ? 'bg-gradient-to-r from-cyan-500 to-sky-400 text-white shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => unit !== 'F' && onToggleUnit()}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                unit === 'F'
                  ? 'bg-gradient-to-r from-cyan-500 to-sky-400 text-white shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              °F
            </button>
          </div>

          {/* THEME TOGGLE */}
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-full bg-slate-100/80 dark:bg-slate-900/80 hover:bg-amber-500/10 dark:hover:bg-cyan-500/20 text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-cyan-400 border border-slate-200/80 dark:border-slate-800 transition-all duration-200 group"
            title={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
            aria-label="Toggle dark/light theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600 group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
