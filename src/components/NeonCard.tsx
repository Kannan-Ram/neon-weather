import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface NeonCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'purple' | 'magenta' | 'blue';
}

export const NeonCard = ({
  children,
  className = '',
  glowColor = 'cyan',
}: NeonCardProps) => {
  const glowColors = {
    cyan: 'shadow-neon-cyan',
    purple: 'shadow-neon-purple',
    magenta: 'shadow-neon-magenta',
    blue: 'shadow-neon-blue',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`neon-card noise-texture ${glowColors[glowColor]} ${className}`}
    >
      {children}
    </motion.div>
  );
};
