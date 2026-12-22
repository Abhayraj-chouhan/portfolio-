import { useRef } from 'react';

const ACCENT_MAP = {
  indigo: {
    glow: 'rgba(99, 102, 241, 0.14)',
    border: 'rgba(129, 140, 248, 0.42)',
  },
  violet: {
    glow: 'rgba(139, 92, 246, 0.14)',
    border: 'rgba(167, 139, 250, 0.42)',
  },
  sky: {
    glow: 'rgba(56, 189, 248, 0.13)',
    border: 'rgba(56, 189, 248, 0.4)',
  },
  emerald: {
    glow: 'rgba(52, 211, 153, 0.12)',
    border: 'rgba(52, 211, 153, 0.36)',
  },
  amber: {
    glow: 'rgba(251, 191, 36, 0.11)',
    border: 'rgba(251, 191, 36, 0.35)',
  },
};

/**
 * Mouse-tracking spotlight container using CSS custom properties directly on the DOM node
 * so pointer movement causes zero React re-renders.
 */
export default function SpotlightCard({
  children,
  accent = 'indigo',
  className = '',
  onMouseMove,
  ...props
}) {
  const cardRef = useRef(null);
  const colors = ACCENT_MAP[accent] || ACCENT_MAP.indigo;

  const handleMouseMove = (event) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    }
    if (onMouseMove) onMouseMove(event);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        '--spotlight-color': colors.glow,
        '--spotlight-border': colors.border,
      }}
      className={`spotlight-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
