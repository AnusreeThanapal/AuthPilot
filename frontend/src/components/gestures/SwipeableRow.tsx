import React from 'react';
import { useDrag } from '@use-gesture/react';
import { motion, useSpring } from 'motion/react';
import { Check, X } from 'lucide-react';

export interface SwipeableRowProps {
  children: React.ReactNode;
  onSwipeRight?: () => void; // e.g. Approve
  onSwipeLeft?: () => void;  // e.g. Flag / Reject
  threshold?: number;
}

export const SwipeableRow: React.FC<SwipeableRowProps> = ({
  children,
  onSwipeRight,
  onSwipeLeft,
  threshold = 80,
}) => {
  const x = useSpring(0, { stiffness: 400, damping: 30 });
  const [swipeState, setSwipeState] = React.useState<'none' | 'right' | 'left'>('none');

  const bind = useDrag(
    ({ movement: [mx], down }) => {
      if (down) {
        x.set(mx);
        if (mx > threshold) setSwipeState('right');
        else if (mx < -threshold) setSwipeState('left');
        else setSwipeState('none');
      } else {
        if (mx > threshold && onSwipeRight) {
          onSwipeRight();
        } else if (mx < -threshold && onSwipeLeft) {
          onSwipeLeft();
        }
        x.set(0);
        setSwipeState('none');
      }
    },
    { axis: 'x', filterTaps: true }
  );

  return (
    <div style={{ position: 'relative', overflow: 'hidden', width: '100%' }}>
      {/* Background action reveals */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 16px',
          backgroundColor:
            swipeState === 'right'
              ? 'var(--color-status-success-subtle)'
              : swipeState === 'left'
              ? 'var(--color-status-danger-subtle)'
              : 'transparent',
          transition: 'background-color 0.15s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-status-success)', fontWeight: 600, fontSize: '12px' }}>
          <Check size={16} />
          <span>Approve Fast-Track</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-status-danger)', fontWeight: 600, fontSize: '12px' }}>
          <span>Flag Gaps</span>
          <X size={16} />
        </div>
      </div>

      {/* Draggable Foreground Row */}
      <motion.div
        {...(bind() as any)}
        style={{
          x,
          touchAction: 'pan-y',
          position: 'relative',
          backgroundColor: 'var(--color-surface-card)',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
