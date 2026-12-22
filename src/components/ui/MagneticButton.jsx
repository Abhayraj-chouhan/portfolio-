import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle magnetic button/link wrapper inspired by Linear & Awwwards craft.
 * Automatically disables magnetic displacement for reduced-motion or touch devices.
 */
export default function MagneticButton({
  children,
  as = 'button',
  variant = 'primary',
  className = '',
  strength = 0.22,
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    x.set(Math.max(-7, Math.min(7, offsetX * strength)));
    y.set(Math.max(-7, Math.min(7, offsetY * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses = {
    primary:
      'bg-zinc-100 text-zinc-950 hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_12px_30px_-10px_rgba(129,140,248,0.45)]',
    secondary:
      'bg-white/[0.04] text-zinc-100 border border-white/[0.1] hover:bg-white/[0.08] hover:border-white/[0.2] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
    ghost:
      'bg-transparent text-zinc-300 hover:text-white hover:bg-white/[0.06]',
  };

  const MotionComponent = as === 'a' ? motion.a : motion.button;

  return (
    <MotionComponent
      ref={ref}
      style={{ x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] cursor-pointer ${
        variantClasses[variant] || variantClasses.primary
      } ${className}`}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
