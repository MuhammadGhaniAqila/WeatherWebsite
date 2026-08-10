import React, { useMemo } from 'react';

export default function Atmosphere({ atmosphere = 'clear', isDay = 1, isDark = true }) {
  // Generate static random positions for rain drops / stars so they don't re-render on every state update
  const rainDrops = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: `${(i * 3.7 + (i * 7) % 11) % 100}%`,
      duration: `${0.8 + (i % 5) * 0.25}s`,
      delay: `${(i % 7) * 0.15}s`,
      opacity: 0.2 + (i % 4) * 0.15,
      height: `${20 + (i % 4) * 12}px`
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      top: `${(i * 13) % 85}%`,
      left: `${(i * 17) % 95}%`,
      delay: `${(i % 5) * 0.6}s`,
      duration: `${2 + (i % 4)}s`,
      size: i % 3 === 0 ? 'w-1.5 h-1.5' : 'w-1 h-1'
    }));
  }, []);

  const sunParticles = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      top: `${10 + (i * 7) % 60}%`,
      left: `${5 + (i * 13) % 90}%`,
      delay: `${i * 0.5}s`,
      duration: `${6 + (i % 4) * 2}s`
    }));
  }, []);

  // Determine dynamic gradient classes
  const getGradientClass = () => {
    if (isDark) {
      switch (atmosphere) {
        case 'clear':
          return isDay
            ? 'from-slate-950 via-sky-950/40 to-slate-950'
            : 'from-slate-950 via-indigo-950/60 to-slate-950';
        case 'cloudy':
          return 'from-slate-950 via-slate-900 to-cyan-950/30';
        case 'rain':
          return 'from-slate-950 via-blue-950/50 to-slate-950';
        case 'thunderstorm':
          return 'from-slate-950 via-purple-950/40 to-slate-950';
        case 'night':
          return 'from-slate-950 via-indigo-950/70 to-slate-900';
        default:
          return 'from-slate-950 via-slate-900 to-slate-950';
      }
    } else {
      switch (atmosphere) {
        case 'clear':
          return isDay
            ? 'from-sky-50 via-sky-100/70 to-cyan-50'
            : 'from-indigo-100 via-purple-50 to-slate-100';
        case 'cloudy':
          return 'from-slate-100 via-blue-50/60 to-slate-200/50';
        case 'rain':
          return 'from-slate-200/70 via-blue-100/50 to-slate-100';
        case 'thunderstorm':
          return 'from-slate-300/80 via-purple-100/60 to-slate-200';
        case 'night':
          return 'from-slate-200 via-indigo-100/70 to-slate-300/60';
        default:
          return 'from-slate-50 via-white to-sky-50';
      }
    }
  };

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-1000">
      {/* Base Gradient Layer */}
      <div className={`absolute inset-0 bg-gradient-to-b ${getGradientClass()} transition-all duration-1000`} />

      {/* Atmospheric Glow Orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* SUNNY ATMOSPHERE (Clear Day) */}
      {atmosphere === 'clear' && isDay === 1 && (
        <div className="absolute top-10 right-10 md:right-32 w-72 h-72 rounded-full bg-amber-400/15 blur-2xl animate-float">
          {/* Subtle Sun particles */}
          {sunParticles.map(p => (
            <div
              key={p.id}
              className="absolute w-2 h-2 rounded-full bg-amber-300/40 animate-pulse-glow"
              style={{
                top: p.top,
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration
              }}
            />
          ))}
        </div>
      )}

      {/* NIGHT ATMOSPHERE */}
      {(atmosphere === 'night' || (atmosphere === 'clear' && isDay === 0)) && (
        <>
          {/* Moon Glow Aura */}
          <div className="absolute top-12 right-12 md:right-36 w-48 h-48 rounded-full bg-indigo-300/10 blur-2xl animate-pulse-glow" />
          {/* Twinkling Stars */}
          {stars.map(star => (
            <div
              key={star.id}
              className={`absolute rounded-full bg-white/70 animate-twinkle ${star.size}`}
              style={{
                top: star.top,
                left: star.left,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          ))}
        </>
      )}

      {/* CLOUDY ATMOSPHERE */}
      {atmosphere === 'cloudy' && (
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-10 left-0 w-[600px] h-[250px] bg-slate-400/10 dark:bg-slate-300/5 rounded-full blur-3xl animate-cloud" />
          <div className="absolute top-1/3 right-0 w-[700px] h-[300px] bg-sky-400/10 dark:bg-sky-200/5 rounded-full blur-3xl animate-cloud" style={{ animationDelay: '-15s' }} />
        </div>
      )}

      {/* RAIN ATMOSPHERE */}
      {atmosphere === 'rain' && (
        <div className="absolute inset-0 pointer-events-none">
          {rainDrops.map(drop => (
            <div
              key={drop.id}
              className="absolute w-[1.5px] bg-gradient-to-b from-cyan-300/60 to-blue-500/20 rounded-full"
              style={{
                left: drop.left,
                height: drop.height,
                opacity: drop.opacity,
                animation: `rainFall ${drop.duration} linear infinite`,
                animationDelay: drop.delay
              }}
            />
          ))}
        </div>
      )}

      {/* THUNDERSTORM ATMOSPHERE */}
      {atmosphere === 'thunderstorm' && (
        <>
          {/* Rain drops */}
          <div className="absolute inset-0 pointer-events-none">
            {rainDrops.slice(0, 20).map(drop => (
              <div
                key={drop.id}
                className="absolute w-[1.5px] bg-gradient-to-b from-cyan-200/70 to-indigo-400/30 rounded-full"
                style={{
                  left: drop.left,
                  height: drop.height,
                  opacity: drop.opacity,
                  animation: `rainFall ${drop.duration} linear infinite`,
                  animationDelay: drop.delay
                }}
              />
            ))}
          </div>
          {/* Lightning Flash Overlay */}
          <div className="absolute inset-0 bg-indigo-200/15 dark:bg-purple-300/10 animate-lightning pointer-events-none" />
        </>
      )}
    </div>
  );
}
