import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 mb-14"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={experienceData.eyebrow}
          title={experienceData.title}
          titleAccent={experienceData.titleAccent}
          subtitle={experienceData.subtitle}
        />

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-11 space-y-8">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 -translate-x-1/2 top-3 bottom-3 w-px bg-white/[0.09]"
          />
          {/* Scroll-linked animated progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute left-3 sm:left-4 -translate-x-1/2 top-3 bottom-3 w-[1.5px] origin-top bg-gradient-to-b from-indigo-400 via-violet-400 to-sky-400"
          />

          {experienceData.items.map((item, idx) => {
            const isInternship = item.type === 'Internship';
            const Icon = isInternship ? Briefcase : GraduationCap;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Luminous node dot (mathematically centered on left-3 / sm:left-4 rail) */}
                <span
                  aria-hidden="true"
                  className="absolute -left-5 sm:-left-7 -translate-x-1/2 top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#050507] border border-indigo-400/60 shadow-[0_0_16px_rgba(99,102,241,0.55)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />
                </span>

                <SpotlightCard
                  accent={isInternship ? 'indigo' : 'sky'}
                  className="p-6 sm:p-7"
                >
                  {/* Header row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-indigo-300">
                        <Icon className="h-3 w-3" />
                        <span>{item.type}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-100 tracking-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-zinc-300">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.035] border border-white/[0.08] px-3 py-1 font-mono text-[11.5px] text-zinc-200">
                        <Calendar className="h-3 w-3 text-indigo-400" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Description bullets */}
                  <ul className="space-y-2.5 text-sm text-zinc-400 leading-[1.7] mb-5">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400/80"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/[0.03] border border-white/[0.07] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
