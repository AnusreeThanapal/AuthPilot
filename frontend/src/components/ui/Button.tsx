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
        padding: '0.45rem 0.875rem',
        fontSize: '0.8125rem',
        minHeight: '34px',
        gap: '6px',
      },
      md: {
        padding: '0.625rem 1.125rem',
        fontSize: '0.875rem',
        minHeight: '42px',
        gap: '8px',
      },
      lg: {
        padding: '0.75rem 1.5rem',
        fontSize: '0.9375rem',
        minHeight: '48px',
        gap: '10px',
      },
    }[size];

    const variantStyles: Record<string, React.CSSProperties> = {
      primary: {
        backgroundColor: 'var(--color-accent)',
        color: 'var(--color-accent-contrast)',
        border: '1px solid var(--color-accent)',
      },
      secondary: {
        backgroundColor: 'var(--color-surface-subtle)',
        color: 'var(--color-ink)',
        border: '1px solid var(--color-border)',
      },
      outline: {
        backgroundColor: 'var(--color-surface)',
        color: 'var(--color-ink)',
        border: '1px solid var(--color-border-strong)',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: 'var(--color-ink-secondary)',
        border: '1px solid transparent',
      },
      danger: {
        backgroundColor: 'var(--color-danger)',
        color: '#ffffff',
        border: '1px solid var(--color-danger)',
      },
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.01 }}
        transition={springPresets.press}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'inherit',
          fontWeight: 600,
          borderRadius: 'var(--radius-md, 10px)',
          cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.55 : 1,
          boxShadow: variant === 'primary' || variant === 'danger' ? 'var(--shadow-sm)' : 'none',
          outline: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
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
        {!isLoading && leftIcon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{leftIcon}</span>}
        <span>{children}</span>
        {!isLoading && rightIcon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
