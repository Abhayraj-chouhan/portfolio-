import { motion } from 'framer-motion';
import { Code2, BadgeCheck, Trophy, Medal, ArrowUpRight } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';

const ICONS = {
  Code2,
  BadgeCheck,
  Trophy,
  Medal,
};

const ICON_STYLES = {
  emerald: 'text-emerald-300 bg-emerald-500/12 border-emerald-400/20',
  indigo: 'text-indigo-300 bg-indigo-500/12 border-indigo-400/20',
  amber: 'text-amber-300 bg-amber-500/12 border-amber-400/20',
  sky: 'text-sky-300 bg-sky-500/12 border-sky-400/20',
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24 lg:py-28">
      <div
        className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 mb-14"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={achievementsData.eyebrow}
          title={achievementsData.title}
          titleAccent={achievementsData.titleAccent}
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievementsData.items.map((item, idx) => {
            const Icon = ICONS[item.icon] || Trophy;
            const cardContent = (
              <SpotlightCard
                accent={item.accent}
                className="h-full p-5 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                        ICON_STYLES[item.accent] || ICON_STYLES.indigo
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-zinc-200 bg-white/[0.04] border border-white/[0.07] rounded-lg px-2 py-0.5">
                      {item.metric}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-[15px] font-semibold text-zinc-100 tracking-tight group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                {item.href && (
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-300/90 group-hover:text-emerald-200 transition-colors">
                    <span>{item.linkLabel || 'View link'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                )}
              </SpotlightCard>
            );

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded-2xl"
                  >
                    {cardContent}
                  </a>
                ) : (
                  cardContent
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
