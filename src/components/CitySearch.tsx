import { useState } from 'react';
import { motion } from 'framer-motion';
import { NeonCard } from './NeonCard';

interface CitySearchProps {
  onSearch: (city: string) => void;
  loading?: boolean;
}

export const CitySearch = ({ onSearch, loading = false }: CitySearchProps) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <NeonCard className="max-w-md w-full" glowColor="purple">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h2 className="text-2xl font-bold text-neon-purple neon-text text-center">
          Search Location
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              disabled={loading}
              className="w-full px-4 py-3 bg-cyber-darker/50 border-2 border-neon-purple/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple focus:shadow-neon-purple transition-all duration-300 disabled:opacity-50"
            />
            <motion.div
              className="absolute inset-0 rounded-lg border-2 border-neon-purple opacity-0 pointer-events-none"
              animate={{
                opacity: city ? [0.3, 0.6, 0.3] : 0,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </div>

          <motion.button
            type="submit"
            disabled={!city.trim() || loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full px-6 py-3 bg-neon-purple/20 hover:bg-neon-purple/30 border-2 border-neon-purple rounded-lg text-neon-purple font-bold transition-all duration-300 shadow-neon-purple disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="inline-block mr-2"
                >
                  ↻
                </motion.span>
                Searching...
              </span>
            ) : (
              '🔍 Search Weather'
            )}
          </motion.button>
        </form>

        <div className="text-center text-sm text-gray-400 pt-2">
          <p>Try: New York, London, Tokyo, Paris...</p>
        </div>
      </motion.div>
    </NeonCard>
  );
};
