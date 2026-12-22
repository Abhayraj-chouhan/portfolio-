import { motion } from 'framer-motion';
import {
  Terminal,
  Layout,
  Server,
  Cpu,
  Database,
  Wrench,
  BookOpen,
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Server,
  Cpu,
  Database,
  Wrench,
};

const ICON_BADGE_STYLES = {
  indigo: 'text-indigo-300 bg-indigo-500/12 border-indigo-400/20',
  sky: 'text-sky-300 bg-sky-500/12 border-sky-400/20',
  violet: 'text-violet-300 bg-violet-500/12 border-violet-400/20',
  emerald: 'text-emerald-300 bg-emerald-500/12 border-emerald-400/20',
  amber: 'text-amber-300 bg-amber-500/12 border-amber-400/20',
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      {/* Subtle section divider */}
      <div
        className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 mb-14"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={skillsData.eyebrow}
          title={skillsData.title}
          titleAccent={skillsData.titleAccent}
          subtitle={skillsData.subtitle}
        />

        {/* 6 Categorized Skill Cards — zero fake percentages */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillsData.categories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon] || Terminal;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  accent={category.accent}
                  className="h-full p-6 flex flex-col"
                >
                  <div className="flex items-start gap-3.5 mb-5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        ICON_BADGE_STYLES[category.accent] || ICON_BADGE_STYLES.indigo
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-zinc-100 tracking-tight">
                        {category.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg bg-white/[0.035] border border-white/[0.075] px-2.5 py-1 text-xs font-medium text-zinc-300 hover:text-white hover:border-indigo-400/35 hover:bg-indigo-500/10 transition-colors duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Core CS Foundations strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
        >
          <div className="inline-flex items-center gap-2 shrink-0 text-xs font-mono uppercase tracking-[0.14em] text-zinc-400">
            <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
            <span>Core CS</span>
          </div>
          <div className="hidden sm:block h-4 w-px bg-white/[0.1]" aria-hidden="true" />
          <div className="flex flex-wrap gap-2">
            {skillsData.coreCs.map((subject) => (
              <span
                key={subject}
                className="font-mono text-[11.5px] text-zinc-300 bg-white/[0.03] border border-white/[0.06] rounded-md px-2.5 py-1"
              >
                {subject}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
