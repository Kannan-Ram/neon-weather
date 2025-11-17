import { motion } from 'framer-motion';

interface AudioToggleProps {
  isMuted: boolean;
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioToggle = ({
  isMuted,
  isPlaying,
  onToggle,
}: AudioToggleProps) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-cyber-darker/80 backdrop-blur-lg border-2 border-neon-cyan/50 flex items-center justify-center text-2xl shadow-neon-cyan hover:shadow-neon-cyan/80 transition-all duration-300 z-50"
      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
    >
      {!isPlaying ? (
        <span className="text-gray-500">🔇</span>
      ) : isMuted ? (
        <motion.span
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.3 }}
        >
          🔇
        </motion.span>
      ) : (
        <motion.span
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-neon-cyan"
        >
          🔊
        </motion.span>
      )}

      {/* Pulse effect when playing */}
      {isPlaying && !isMuted && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-neon-cyan"
          animate={{
            scale: [1, 1.5],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      )}
    </motion.button>
  );
};
