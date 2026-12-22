import { motion } from 'framer-motion';
import { GraduationCap, Layers, Sparkles, Code2, ArrowUpRight } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';

const ICONS = {
  GraduationCap,
  Layers,
  Sparkles,
  Code2,
};

const ICON_COLORS = {
  indigo: 'text-indigo-300 bg-indigo-500/12 border-indigo-400/20',
  sky: 'text-sky-300 bg-sky-500/12 border-sky-400/20',
  violet: 'text-violet-300 bg-violet-500/12 border-violet-400/20',
  emerald: 'text-emerald-300 bg-emerald-500/12 border-emerald-400/20',
};

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative column */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={aboutData.eyebrow}
              title={aboutData.title}
              titleAccent={aboutData.titleAccent}
            />

            <div className="relative mt-8 pl-5 sm:pl-6 border-l border-white/[0.09] space-y-5">
              {/* Subtle accent segment on the vertical rule */}
              <span
                aria-hidden="true"
                className="absolute -left-px top-0 h-16 w-[2px] bg-gradient-to-b from-indigo-400 to-sky-400 rounded-full"
              />
              {aboutData.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="text-sm sm:text-[15.5px] text-zinc-400 leading-[1.78]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>

          {/* 2x2 Bento summary cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {aboutData.cards.map((card, idx) => {
              const Icon = ICONS[card.icon] || Code2;
              const cardContent = (
                <SpotlightCard accent={card.accent} className="h-full p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        ICON_COLORS[card.accent] || ICON_COLORS.indigo
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                      <span>{card.label}</span>
                      {card.href && (
                        <ArrowUpRight className="h-3 w-3 text-emerald-400/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100 tracking-tight group-hover:text-white transition-colors">
                    {card.value}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-zinc-400 leading-relaxed">
                    {card.detail}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-zinc-500 leading-relaxed">
                    {card.subDetail}
                  </p>
                </SpotlightCard>
              );

              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  {card.href ? (
                    <a
                      href={card.href}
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
      </div>
    </section>
  );
}
