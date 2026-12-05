import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

export interface CardProps extends HTMLMotionProps<'div'> {
  elevation?: 'flat' | 'raised' | 'overlay';
  interactive?: boolean;
  padding?: 'compact' | 'default' | 'spacious';
}

export const Card: React.FC<CardProps> = ({
  elevation = 'raised',
  interactive = false,
  padding = 'default',
  children,
  style,
  className = '',
  ...props
}) => {
  const shadow = {
    flat: 'none',
    raised: 'var(--shadow-sm)',
    overlay: 'var(--shadow-lg)',
  }[elevation];

  const padValue = {
    compact: '18px',
    default: 'var(--density-card-padding, 28px)',
    spacious: '32px',
  }[padding];

  return (
    <motion.div
      whileHover={interactive ? { y: -2, boxShadow: 'var(--shadow-md)' } : undefined}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1px solid var(--color-border)',
        boxShadow: shadow,
        padding: padValue,
        transition: 'border-color 0.15s ease',
        ...style,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
