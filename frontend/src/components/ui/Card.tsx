import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

export interface CardProps extends HTMLMotionProps<'div'> {
  elevation?: 'flat' | 'raised' | 'overlay';
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({
  elevation = 'raised',
  interactive = false,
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

  return (
    <motion.div
      whileHover={interactive ? { y: -2, boxShadow: 'var(--shadow-md)' } : undefined}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      style={{
        backgroundColor: 'var(--color-surface-card)',
        borderRadius: 'var(--radius-lg, 10px)',
        border: '1px solid var(--color-border-subtle)',
        boxShadow: shadow,
        padding: 'var(--space-4, 16px)',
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

