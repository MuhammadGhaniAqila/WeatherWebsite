// Open-Meteo Weather Service API

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const REVERSE_GEO_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

// Default city: Purwokerto, Indonesia
export const DEFAULT_LOCATION = {
  name: 'Purwokerto',
  country: 'Indonesia',
  admin1: 'Central Java',
  latitude: -7.4243,
  longitude: 109.2391,
};

/**
 * Maps WMO Weather Interpretation Codes to human readable info, atmosphere types, and moods.
 */
export function interpretWeatherCode(code, isDay = 1) {
  // 0: Clear sky
  if (code === 0) {
    if (isDay) {
      return {
        condition: 'Clear Sky',
        atmosphere: 'clear',
        iconName: 'Sun',
        moodTitle: 'Energetic Day',
        moodSubtitle: 'Perfect weather to go outside, hang out, or explore somewhere new.',
        moodCategory: 'Sunny',
        badgeColor: 'from-amber-400 to-orange-500',
        recommendations: [
          { id: 'outdoor', title: 'Outdoor Walking', category: 'Outdoor', icon: 'Footprints', desc: 'Enjoy the warmth and soak up natural Vitamin D.' },
          { id: 'cafe', title: 'Patio Cafe Visit', category: 'Social', icon: 'Coffee', desc: 'Sip your favorite iced coffee outdoors.' },
          { id: 'photo', title: 'Landscape Photography', category: 'Creative', icon: 'Camera', desc: 'Great natural lighting for crisp photos.' },
          { id: 'sports', title: 'Outdoor Exercise', category: 'Fitness', icon: 'Activity', desc: 'Great time for running or cycling.' },
          { id: 'park', title: 'Park Picnic', category: 'Leisure', icon: 'Trees', desc: 'Relax under a shading tree with friends.' },
        ]
      };
    } else {
      return {
        condition: 'Clear Night',
        atmosphere: 'night',
        iconName: 'Moon',
        moodTitle: 'Stargazing Night',
        moodSubtitle: 'A quiet, crystal-clear sky perfect for relaxing or cloudless night walks.',
        moodCategory: 'Night',
        badgeColor: 'from-indigo-500 to-purple-600',
        recommendations: [
          { id: 'stargaze', title: 'Stargazing', category: 'Outdoor', icon: 'Sparkles', desc: 'Look up at the clear night sky.' },
          { id: 'music', title: 'Ambient Playlist', category: 'Relaxation', icon: 'Music', desc: 'Listen to lo-fi beats or deep ambient sounds.' },
          { id: 'reading', title: 'Night Reading', category: 'Focus', icon: 'BookOpen', desc: 'Curl up with an inspiring book.' },
          { id: 'walk', title: 'Evening Walk', category: 'Fitness', icon: 'Footprints', desc: 'Enjoy the peaceful cool evening air.' }
        ]
      };
    }
  }

  // 1, 2, 3: Mainly clear, partly cloudy, overcast
  if (code >= 1 && code <= 3) {
    const isOvercast = code === 3;
    return {
      condition: code === 1 ? 'Mainly Clear' : code === 2 ? 'Partly Cloudy' : 'Overcast',
      atmosphere: isOvercast ? 'cloudy' : (isDay ? 'clear' : 'night'),
      iconName: isOvercast ? 'Cloud' : (isDay ? 'CloudSun' : 'CloudMoon'),
      moodTitle: 'Chill Day',
      moodSubtitle: 'A calm, soft atmosphere for focusing, taking things slow, or casual outings.',
      moodCategory: 'Cloudy',
      badgeColor: 'from-cyan-400 to-blue-500',
      recommendations: [
        { id: 'study', title: 'Deep Focus Session', category: 'Work', icon: 'Laptop', desc: 'Ideal lighting with no harsh glare on your screens.' },
        { id: 'cafe', title: 'Cozy Cafe Spot', category: 'Social', icon: 'Coffee', desc: 'Work or chat with a comfortable warm drink.' },
        { id: 'walk', title: 'Casual Stroll', category: 'Leisure', icon: 'Footprints', desc: 'Pleasant temperatures with low UV exposure.' },
        { id: 'music', title: 'Acoustic Vibes', category: 'Relaxation', icon: 'Music', desc: 'Unwind with mellow tunes.' }
      ]
    };
  }

  // 45, 48: Fog
  if (code === 45 || code === 48) {
    return {
      condition: 'Foggy',
      atmosphere: 'cloudy',
      iconName: 'CloudFog',
      moodTitle: 'Mystic & Calm',
      moodSubtitle: 'Enveloping fog offers a peaceful, meditative atmosphere indoors or outdoors.',
      moodCategory: 'Fog',
      badgeColor: 'from-slate-400 to-gray-600',
      recommendations: [
        { id: 'tea', title: 'Warm Tea Break', category: 'Comfort', icon: 'CupSoda', desc: 'Brew hot chamomile or Earl Grey tea.' },
        { id: 'reading', title: 'Cozy Reading', category: 'Focus', icon: 'BookOpen', desc: 'A quiet atmosphere for immersive novels.' },
        { id: 'movie', title: 'Mystery Movie', category: 'Entertainment', icon: 'Film', desc: 'Match the misty vibe with cinematic mystery.' }
      ]
    };
  }

  // 51, 53, 55, 61, 63, 65, 80, 81, 82: Drizzle & Rain
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      condition: code >= 63 ? 'Heavy Rain' : 'Rainy',
      atmosphere: 'rain',
      iconName: code >= 63 ? 'CloudRainWind' : 'CloudRain',
      moodTitle: 'Cozy Day',
      moodSubtitle: 'Perfect time for soothing music, movies, coffee, or getting creative work done.',
      moodCategory: 'Rainy',
      badgeColor: 'from-blue-500 to-indigo-600',
      recommendations: [
        { id: 'music', title: 'Rainy Day Playlist', category: 'Relaxation', icon: 'Music', desc: 'Listen to jazz, piano, or gentle rain sounds.' },
        { id: 'movie', title: 'Movie Marathon', category: 'Entertainment', icon: 'Film', desc: 'Watch your favorite movie series in bed.' },
        { id: 'gaming', title: 'Indie Gaming Session', category: 'Gaming', icon: 'Gamepad2', desc: 'Get lost in an immersive narrative game.' },
        { id: 'coffee', title: 'Hot Chocolate / Coffee', category: 'Comfort', icon: 'Coffee', desc: 'Warm up with your favorite hot drink.' },
        { id: 'journal', title: 'Creative Writing', category: 'Creative', icon: 'PenTool', desc: 'Write thoughts or code while rain drops tap the window.' }
      ]
    };
  }

  // 95, 96, 99: Thunderstorm
  if (code >= 95) {
    return {
      condition: 'Thunderstorm',
      atmosphere: 'thunderstorm',
      iconName: 'CloudLightning',
      moodTitle: 'Stay In',
      moodSubtitle: 'Electric energy outside. Better keep things super cozy indoors today.',
      moodCategory: 'Storm',
      badgeColor: 'from-purple-600 to-slate-800',
      recommendations: [
        { id: 'home', title: 'Indoor Cozying', category: 'Safety', icon: 'Home', desc: 'Stay warm under a soft blanket.' },
        { id: 'gaming', title: 'Console / PC Gaming', category: 'Gaming', icon: 'Gamepad2', desc: 'Challenge friends online or play solo.' },
        { id: 'movie', title: 'Blockbuster Thriller', category: 'Entertainment', icon: 'Tv', desc: 'High energy cinematic experience.' },
        { id: 'podcast', title: 'Deep Dive Podcast', category: 'Learning', icon: 'Headphones', desc: 'Listen to gripping audio stories.' }
      ]
    };
  }

  // Snow (71..77) or default
  return {
    condition: 'Brisk & Fresh',
    atmosphere: 'cloudy',
    iconName: 'Snowflake',
    moodTitle: 'Crisp & Cool',
    moodSubtitle: 'Fresh brisk air outdoors. Remember to layer up and stay warm!',
    moodCategory: 'Cold',
    badgeColor: 'from-cyan-300 to-blue-400',
    recommendations: [
      { id: 'soup', title: 'Warm Soup Meal', category: 'Comfort', icon: 'Soup', desc: 'Hearty warm meals to keep core temp cozy.' },
      { id: 'hotcocoa', title: 'Hot Cocoa', category: 'Leisure', icon: 'Coffee', desc: 'Rich chocolate beverage with marshmallows.' },
      { id: 'reading', title: 'Fireplace Reading', category: 'Relaxation', icon: 'BookOpen', desc: 'Enjoy cozy indoor quiet time.' }
    ]
  };
}

/**
 * Search cities using Open-Meteo Geocoding API
 */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];
  try {
    const response = await fetch(
      `${GEOCODING_BASE_URL}?name=${encodeURIComponent(query.trim())}&count=8&language=en&format=json`
    );
    if (!response.ok) throw new Error('Failed to fetch city suggestions');
    const data = await response.json();
    if (!data.results) return [];

    return data.results.map((item) => ({
      id: `${item.id}-${item.latitude}-${item.longitude}`,
      name: item.name,
      country: item.country || '',
      admin1: item.admin1 || '',
      countryCode: item.country_code || '',
      latitude: item.latitude,
      longitude: item.longitude,
    }));
  } catch (err) {
    console.error('Search cities error:', err);
    return [];
  }
}

/**
 * Reverse Geocode coordinates to city name
 */
export async function reverseGeocode(latitude, longitude) {
  try {
    const res = await fetch(`${REVERSE_GEO_URL}?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
    if (res.ok) {
      const data = await res.json();
      return {
        name: data.city || data.locality || data.principalSubdivision || 'Current Location',
        country: data.countryName || '',
        admin1: data.principalSubdivision || '',
        latitude,
        longitude
      };
    }
  } catch (err) {
    console.warn('Reverse geocode fallback failed:', err);
  }
  return {
    name: 'Current Location',
    country: '',
    admin1: '',
    latitude,
    longitude
  };
}

/**
 * Fetches current weather, hourly forecast, and 7-day forecast from Open-Meteo
 */
export async function fetchWeatherData(latitude, longitude) {
  try {
    const url = `${WEATHER_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,visibility,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,uv_index_max&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather service HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    if (!data || !data.current) {
      throw new Error('Invalid weather data structure returned');
    }

    // Current weather interpretation
    const currentWeatherInfo = interpretWeatherCode(
      data.current.weather_code,
      data.current.is_day
    );

    // Format hourly forecast (next 24 hours starting from current hour index)
    const nowISO = new Date().toISOString().slice(0, 13);
    const hourlyTimes = data.hourly.time || [];
    let startIndex = hourlyTimes.findIndex(t => t.startsWith(nowISO));
    if (startIndex < 0) startIndex = 0;

    const hourlyForecast = [];
    const maxHourly = Math.min(startIndex + 24, hourlyTimes.length);

    for (let i = startIndex; i < maxHourly; i++) {
      const timeStr = hourlyTimes[i];
      const hourDate = new Date(timeStr);
      const hourCode = data.hourly.weather_code[i];
      const h = hourDate.getHours();
      const isDayHour = h >= 6 && h <= 18 ? 1 : 0;
      const info = interpretWeatherCode(hourCode, isDayHour);

      hourlyForecast.push({
        time: hourDate.toLocaleTimeString([], { hour: 'numeric', hour12: true }),
        rawTime: timeStr,
        timestamp: hourDate.getTime(),
        temp: Math.round(data.hourly.temperature_2m[i]),
        rainProb: Math.round(data.hourly.precipitation_probability[i] || 0),
        condition: info.condition,
        iconName: info.iconName,
        weatherCode: hourCode,
        humidity: Math.round(data.hourly.relative_humidity_2m[i] || 0),
        visibility: Math.round((data.hourly.visibility[i] || 10000) / 1000),
        uv: Math.round((data.hourly.uv_index[i] || 0) * 10) / 10
      });
    }

    // Format 7-day daily forecast
    const dailyTimes = data.daily.time || [];
    const dailyForecast = [];

    for (let i = 0; i < Math.min(7, dailyTimes.length); i++) {
      const dayDate = new Date(dailyTimes[i] + 'T00:00:00');
      const dayName = i === 0 ? 'Today' : dayDate.toLocaleDateString('en-US', { weekday: 'short' });
      const fullDate = dayDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const dayCode = data.daily.weather_code[i];
      const info = interpretWeatherCode(dayCode, 1);

      dailyForecast.push({
        day: dayName,
        fullDate,
        maxTemp: Math.round(data.daily.temperature_2m_max[i]),
        minTemp: Math.round(data.daily.temperature_2m_min[i]),
        rainProb: Math.round(data.daily.precipitation_probability_max[i] || 0),
        uvMax: Math.round((data.daily.uv_index_max[i] || 0) * 10) / 10,
        condition: info.condition,
        iconName: info.iconName,
        sunrise: data.daily.sunrise[i] ? new Date(data.daily.sunrise[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--',
        sunset: data.daily.sunset[i] ? new Date(data.daily.sunset[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--',
      });
    }

    // Extract current metrics
    const current = {
      temp: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      humidity: Math.round(data.current.relative_humidity_2m),
      windSpeed: Math.round(data.current.wind_speed_10m),
      windDirection: data.current.wind_direction_10m,
      pressure: Math.round(data.current.surface_pressure),
      isDay: data.current.is_day,
      weatherCode: data.current.weather_code,
      condition: currentWeatherInfo.condition,
      atmosphere: currentWeatherInfo.atmosphere,
      iconName: currentWeatherInfo.iconName,
      mood: {
        title: currentWeatherInfo.moodTitle,
        subtitle: currentWeatherInfo.moodSubtitle,
        category: currentWeatherInfo.moodCategory,
        badgeColor: currentWeatherInfo.badgeColor,
        recommendations: currentWeatherInfo.recommendations
      },
      uvIndex: hourlyForecast[0]?.uv ?? 3,
      visibility: hourlyForecast[0]?.visibility ?? 10,
      sunrise: dailyForecast[0]?.sunrise ?? '06:00 AM',
      sunset: dailyForecast[0]?.sunset ?? '06:15 PM'
    };

    return {
      current,
      hourly: hourlyForecast,
      daily: dailyForecast,
      timezone: data.timezone
    };
  } catch (err) {
    console.error('fetchWeatherData error:', err);
    throw err;
  }
}

/**
 * Unit conversion helper functions
 */
export function convertTemp(celsius, unit) {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return celsius;
}

export function convertWindSpeed(kmh, unit) {
  if (unit === 'F') {
    return Math.round(kmh * 0.621371);
  }
  return kmh;
}

export function getWindDirectionCardinal(deg) {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((deg % 360) / 22.5);
  return directions[index % 16];
}

export function getUvCategory(uv) {
  if (uv <= 2) return { text: 'Low', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
  if (uv <= 5) return { text: 'Moderate', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
  if (uv <= 7) return { text: 'High', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' };
  if (uv <= 10) return { text: 'Very High', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
  return { text: 'Extreme', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' };
}
