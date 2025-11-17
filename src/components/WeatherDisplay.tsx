import { motion } from 'framer-motion';
import { NeonCard } from './NeonCard';
import type { WeatherData } from '../utils/fetchWeather';
import { getConditionDetails } from '../utils/weatherMap';

interface WeatherDisplayProps {
  weather: WeatherData;
  location: string;
  onRefresh?: () => void;
}

export const WeatherDisplay = ({
  weather,
  location,
  onRefresh,
}: WeatherDisplayProps) => {
  const condition = getConditionDetails(weather.weatherCode);

  return (
    <NeonCard className="max-w-md w-full">
      <div className="text-center space-y-6">
        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-neon-cyan neon-text">
            {location}
          </h2>
        </motion.div>

        {/* Temperature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="relative"
        >
          <div
            className="text-8xl font-black neon-text"
            style={{ color: condition.color }}
          >
            {Math.round(weather.temperature)}°
          </div>
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 blur-2xl opacity-30"
            style={{ backgroundColor: condition.color }}
          />
        </motion.div>

        {/* Condition */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3
            className="text-3xl font-bold mb-2 neon-text"
            style={{ color: condition.color }}
          >
            {condition.label}
          </h3>
        </motion.div>

        {/* Weather Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 gap-4 pt-4 border-t border-neon-cyan/20"
        >
          <div className="text-left">
            <div className="text-gray-400 text-sm">Wind Speed</div>
            <div className="text-white text-lg font-semibold">
              {Math.round(weather.windSpeed)} km/h
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-sm">Wind Direction</div>
            <div className="text-white text-lg font-semibold">
              {weather.windDirection}°
            </div>
          </div>
        </motion.div>

        {/* Refresh Button */}
        {onRefresh && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05, rotate: 180 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRefresh}
            className="mt-4 px-6 py-3 bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/50 rounded-lg text-neon-cyan font-semibold transition-all duration-300 shadow-neon-cyan"
          >
            ↻ Refresh
          </motion.button>
        )}

        {/* Timestamp */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-xs text-gray-500"
        >
          Last updated: {new Date(weather.time).toLocaleTimeString()}
        </motion.div>
      </div>
    </NeonCard>
  );
};
