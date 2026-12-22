import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Activity, Cpu, Terminal, ShieldCheck } from 'lucide-react';

const EQ_BARS = [0.45, 0.85, 0.6, 1, 0.72, 0.42, 0.9, 0.55, 0.76, 0.48];

/**
 * Bespoke abstract engineering visual for the hero right column:
 * layered geometric orbits, tilted glass architecture code panel,
 * and floating telemetry cards with subtle desktop pointer parallax.
 */
export default function HeroVisual() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 22 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 22 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !containerRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 14);
    rawY.set(ny * 14);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[460px] pt-12 pb-12 sm:pt-14 sm:pb-14 flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient soft radial aura */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-indigo-600/25 via-violet-500/15 to-sky-400/20 blur-3xl pointer-events-none" />

      {/* Rotating geometric orbital rings */}
      <div className="absolute inset-y-4 inset-x-0 sm:inset-2 rounded-full border border-white/[0.06] animate-slow-orbit pointer-events-none">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-indigo-400/80 shadow-[0_0_14px_rgba(129,140,248,0.9)]" />
      </div>
      <div className="absolute inset-y-12 inset-x-6 sm:inset-10 rounded-full border border-dashed border-white/[0.07] animate-slow-orbit-reverse pointer-events-none">
        <span className="absolute bottom-3 right-6 h-1.5 w-1.5 rounded-full bg-sky-400/80 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
      </div>

      {/* Main glass architecture code panel */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
        className="relative z-10 w-[96%] sm:w-[90%] rounded-2xl bg-[#0c0c14]/90 backdrop-blur-2xl border border-white/[0.11] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.09)] overflow-hidden"
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
            <Terminal className="h-3 w-3 text-indigo-400" />
            <span>system.profile.js</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400/90 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            ready
          </span>
        </div>

        {/* Code content */}
        <div className="p-5 font-mono text-[11.5px] sm:text-[12.5px] leading-[1.75] text-zinc-300">
          <div>
            <span className="text-violet-400">const</span>{' '}
            <span className="text-sky-300">engineer</span>{' '}
            <span className="text-zinc-500">=</span>{' '}
            <span className="text-zinc-500">{'{'}</span>
          </div>
          <div className="pl-4">
            <span className="text-zinc-400">focus</span>
            <span className="text-zinc-500">:</span>{' '}
            <span className="text-emerald-300">&apos;Backend + GenAI&apos;</span>
            <span className="text-zinc-500">,</span>
          </div>
          <div className="pl-4">
            <span className="text-zinc-400">stack</span>
            <span className="text-zinc-500">:</span>{' '}
            <span className="text-zinc-500">[</span>
            <span className="text-amber-200">&apos;FastAPI&apos;</span>
            <span className="text-zinc-500">,</span>{' '}
            <span className="text-amber-200">&apos;React&apos;</span>
            <span className="text-zinc-500">,</span>{' '}
            <span className="text-amber-200">&apos;Postgres&apos;</span>
            <span className="text-zinc-500">],</span>
          </div>
          <div className="pl-4">
            <span className="text-zinc-400">voicePipeline</span>
            <span className="text-zinc-500">:</span>{' '}
            <span className="text-indigo-300">&apos;&lt; 1s latency&apos;</span>
            <span className="text-zinc-500">,</span>
          </div>
          <div className="pl-4">
            <span className="text-zinc-400">failover</span>
            <span className="text-zinc-500">:</span>{' '}
            <span className="text-emerald-300">&apos;Gemini → Groq&apos;</span>
            <span className="text-zinc-500">,</span>
          </div>
          <div className="pl-4">
            <span className="text-zinc-400">dsaSolved</span>
            <span className="text-zinc-500">:</span>{' '}
            <span className="text-sky-300">&apos;500+&apos;</span>
            <span className="text-zinc-500">,</span>
          </div>
          <div className="pl-4">
            <span className="text-zinc-400">campus</span>
            <span className="text-zinc-500">:</span>{' '}
            <span className="text-zinc-200">&apos;SGSITS, Indore&apos;</span>
          </div>
          <div>
            <span className="text-zinc-500">{'}'};</span>
          </div>
        </div>

        {/* Footer telemetry bar */}
        <div className="grid grid-cols-3 divide-x divide-white/[0.06] border-t border-white/[0.07] bg-white/[0.015] text-center">
          <div className="py-2.5 px-2">
            <p className="font-mono text-[11px] font-semibold text-zinc-100">73</p>
            <p className="text-[10px] text-zinc-500">Pytest checks</p>
          </div>
          <div className="py-2.5 px-2">
            <p className="font-mono text-[11px] font-semibold text-zinc-100">250+</p>
            <p className="text-[10px] text-zinc-500">DSA curated</p>
          </div>
          <div className="py-2.5 px-2">
            <p className="font-mono text-[11px] font-semibold text-zinc-100">94%</p>
            <p className="text-[10px] text-zinc-500">Peak ML acc.</p>
          </div>
        </div>
      </motion.div>

      {/* Floating satellite card — Top Right: Voice AI Telemetry */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-1 sm:right-0 z-20 glass-surface rounded-xl px-3.5 py-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
            <Activity className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-zinc-200 leading-tight">
              Voice AI Stream
            </p>
            <div className="flex items-center gap-[3px] h-3.5 mt-1">
              {EQ_BARS.map((height, i) => (
                <span
                  key={i}
                  style={{
                    height: `${Math.round(height * 12)}px`,
                    animationDelay: `${i * 0.11}s`,
                  }}
                  className="w-[2.5px] rounded-full bg-gradient-to-t from-indigo-400 to-sky-300 animate-eq-bar"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating satellite card — Bottom Left: Education / Systems Badge */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-0 left-1 sm:left-0 z-20 glass-surface rounded-xl px-3.5 py-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-400/25 text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-zinc-200 leading-tight">
              SGSITS &apos;27 · B.Tech IT
            </p>
            <p className="font-mono text-[10px] text-zinc-400 mt-0.5 flex items-center gap-1">
              <Cpu className="h-2.5 w-2.5 text-sky-400" />
              CGPA 7.60 / 10
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
