import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGeolocation } from './hooks/useGeolocation';
import { useWeather } from './hooks/useWeather';
import { useAudio } from './hooks/useAudio';
import { WeatherAnimator } from './animations/WeatherAnimator';
import { LoadingScreen } from './components/LoadingScreen';
import { WeatherDisplay } from './components/WeatherDisplay';
import { CitySearch } from './components/CitySearch';
import { AudioToggle } from './components/AudioToggle';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animatorRef = useRef<WeatherAnimator | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);

  // Hooks
  const { latitude, longitude, permission, loading: geoLoading } = useGeolocation();
  const {
    weather,
    location,
    loading: weatherLoading,
    error,
    fetchWeatherByCoords,
    fetchWeatherByCity,
    refresh,
    condition,
  } = useWeather();
  const audio = useAudio();

  // Initialize canvas animator
  useEffect(() => {
    if (canvasRef.current && !animatorRef.current) {
      animatorRef.current = new WeatherAnimator(canvasRef.current);
    }

    return () => {
      animatorRef.current?.destroy();
    };
  }, []);

  // Fetch weather when geolocation is available
  useEffect(() => {
    if (latitude !== null && longitude !== null) {
      fetchWeatherByCoords(latitude, longitude);
      setShowSearch(false);
    }
  }, [latitude, longitude, fetchWeatherByCoords]);

  // Show search if permission denied
  useEffect(() => {
    if (permission === 'denied') {
      setShowSearch(true);
    }
  }, [permission]);

  // Update animations when weather changes
  useEffect(() => {
    if (condition && animatorRef.current) {
      animatorRef.current.setWeather(condition.condition);

      // Play corresponding audio
      audio.play(condition.audioLoop);
    }
  }, [condition, audio]);

  // Handle initial load completion
  useEffect(() => {
    if (weather && !weatherLoading) {
      const timer = setTimeout(() => {
        setInitialLoad(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [weather, weatherLoading]);

  // Handle city search
  const handleCitySearch = async (city: string) => {
    await fetchWeatherByCity(city);
    setShowSearch(false);
  };

  // Loading state
  const isLoading = (geoLoading || weatherLoading) && !weather;

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full"
        style={{ background: 'linear-gradient(135deg, #0a0e27 0%, #050814 50%, #1a0a2e 100%)' }}
      />

      {/* Cyberpunk Grid Overlay */}
      <div className="cyber-grid fixed inset-0 opacity-10 pointer-events-none" />

      {/* Loading Screen */}
      <AnimatePresence>
        {(isLoading || initialLoad) && <LoadingScreen />}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {!initialLoad && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 space-y-6"
          >
            {/* App Title */}
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta neon-text mb-8"
            >
              HELLO WEATHER NEON
            </motion.h1>

            {/* Weather Display or Search */}
            {weather && !showSearch ? (
              <WeatherDisplay
                weather={weather}
                location={location}
                onRefresh={refresh}
              />
            ) : (
              <CitySearch
                onSearch={handleCitySearch}
                loading={weatherLoading}
              />
            )}

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="max-w-md w-full px-6 py-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-center backdrop-blur-xl"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Toggle Search Button */}
            {weather && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSearch(!showSearch)}
                className="px-6 py-3 bg-neon-purple/10 hover:bg-neon-purple/20 border border-neon-purple/50 rounded-lg text-neon-purple font-semibold transition-all duration-300 shadow-neon-purple"
              >
                {showSearch ? '← Back to Weather' : '🔍 Change Location'}
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio Toggle */}
      <AudioToggle
        isMuted={audio.isMuted}
        isPlaying={audio.isPlaying}
        onToggle={audio.toggleMute}
      />

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed bottom-6 left-6 text-gray-500 text-sm z-50"
      >
        <p>Powered by Open-Meteo API</p>
      </motion.div>
    </div>
  );
}

export default App;
