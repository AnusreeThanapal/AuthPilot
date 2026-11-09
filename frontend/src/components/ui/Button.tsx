import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { springPresets } from '../../design/motion.ts';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      className = '',
      style,
      ...props
    },
    ref
  ) => {
    const sizeStyles = {
      sm: {
        padding: '0.25rem 0.5rem',
        fontSize: 'var(--font-size-xs, 0.75rem)',
        height: '28px',
        gap: '4px',
      },
      md: {
        padding: '0.5rem 0.875rem',
        fontSize: 'var(--font-size-sm, 0.875rem)',
        height: '36px',
        gap: '6px',
      },
      lg: {
        padding: '0.625rem 1.25rem',
        fontSize: 'var(--font-size-base, 1rem)',
        height: '42px',
        gap: '8px',
      },
    }[size];

    const variantStyles: Record<string, React.CSSProperties> = {
      primary: {
        backgroundColor: 'var(--color-accent-base)',
        color: '#ffffff',
        border: '1px solid transparent',
      },
      secondary: {
        backgroundColor: 'var(--color-surface-raised)',
        color: 'var(--color-text-primary)',
        border: '1px solid var(--color-border-subtle)',
      },
      outline: {
        backgroundColor: 'transparent',
        color: 'var(--color-text-primary)',
        border: '1px solid var(--color-border-strong)',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: 'var(--color-text-primary)',
        border: '1px solid transparent',
      },
      danger: {
        backgroundColor: 'var(--color-status-danger)',
        color: '#ffffff',
        border: '1px solid transparent',
      },
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.97 }}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.01 }}
        transition={springPresets.press}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'inherit',
          fontWeight: 500,
          borderRadius: 'var(--radius-md, 6px)',
          cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
          boxShadow: variant === 'primary' ? 'var(--shadow-sm)' : 'none',
          outline: 'none',
          userSelect: 'none',
          ...sizeStyles,
          ...variantStyles[variant],
          ...style,
        }}
        className={className}
        {...props}
      >
        {isLoading && (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
            style={{
              width: 14,
              height: 14,
              border: '2px solid currentColor',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              display: 'inline-block',
            }}
          />
        )}
        {!isLoading && leftIcon && <span>{leftIcon}</span>}
        <span>{children}</span>
        {!isLoading && rightIcon && <span>{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

