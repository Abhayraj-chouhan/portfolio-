import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, ArrowUpRight } from 'lucide-react';
import { projectCategories, projectsData } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import ProjectPreview from './ProjectPreview';

function ProjectActionButtons({ project }) {
  const showProfileFallback = !project.githubUrl && !project.liveUrl && project.profileUrl;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.1] hover:text-white hover:border-white/[0.2] transition-all duration-200"
        >
          <Github className="h-3.5 w-3.5" />
          <span>Source Code</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 text-zinc-950 px-3.5 py-2 text-xs font-semibold hover:bg-white transition-all duration-200 shadow-[0_6px_18px_-8px_rgba(129,140,248,0.5)]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Live Demo</span>
        </a>
      )}
      {showProfileFallback && (
        <a
          href={project.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.1] hover:text-white hover:border-white/[0.2] transition-all duration-200"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub Profile</span>
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projectsData.items
      : projectsData.items.filter((item) => item.category === activeCategory);

  const featuredProjects = filtered.filter((p) => p.featured);
  const compactProjects = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 mb-14"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Heading + Filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow={projectsData.eyebrow}
            title={projectsData.title}
            titleAccent={projectsData.titleAccent}
            subtitle={projectsData.subtitle}
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white/[0.03] border border-white/[0.08] p-1 self-start lg:self-end"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-lg bg-white/[0.1] border border-white/[0.12]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric layout */}
        <div className="mt-12 space-y-6">
          <AnimatePresence mode="popLayout">
            {/* Large featured horizontal split cards */}
            {featuredProjects.map((project, idx) => {
              const reverseOnDesktop = idx % 2 === 1;
              const primaryUrl = project.liveUrl || project.githubUrl || project.profileUrl;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#10101a]/90 to-[#0a0a11]/95 border border-white/[0.085] hover:border-indigo-400/35 transition-all duration-300 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <div className="grid lg:grid-cols-12">
                    {/* Preview pane */}
                    <div
                      className={`lg:col-span-6 relative overflow-hidden border-b lg:border-b-0 border-white/[0.07] ${
                        reverseOnDesktop
                          ? 'lg:order-2 lg:border-l'
                          : 'lg:order-1 lg:border-r'
                      }`}
                    >
                      {primaryUrl ? (
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="block h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400/70"
                        >
                          <ProjectPreview type={project.previewType} />
                        </a>
                      ) : (
                        <div className="h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <ProjectPreview type={project.previewType} />
                        </div>
                      )}
                    </div>

                    {/* Content pane */}
                    <div
                      className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                        reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-3.5">
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/12 border border-indigo-400/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-indigo-300">
                            <Sparkles className="h-2.5 w-2.5" />
                            Featured
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold tracking-tight text-zinc-100">
                          {primaryUrl ? (
                            <a
                              href={primaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 hover:text-indigo-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded"
                            >
                              <span>{project.title}</span>
                              <ArrowUpRight className="h-5 w-5 text-zinc-500 group-hover:text-indigo-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-indigo-300/90">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-sm text-zinc-400 leading-[1.72]">
                          {project.description}
                        </p>

                        {project.bullets && (
                          <ul className="mt-3.5 space-y-1.5 text-[13px] text-zinc-400/95">
                            {project.bullets.map((pt, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400/80"
                                />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Highlight chips */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.highlights.map((hl) => (
                            <span
                              key={hl}
                              className="rounded-lg bg-emerald-500/[0.08] border border-emerald-400/20 px-2.5 py-1 font-mono text-[10.5px] font-medium text-emerald-300"
                            >
                              {hl}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-white/[0.03] border border-white/[0.07] px-2 py-0.5 font-mono text-[10.5px] text-zinc-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <ProjectActionButtons project={project} />
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Smaller 2/3-column project cards */}
            {compactProjects.length > 0 && (
              <div
                key="compact-projects-grid"
                className={`grid md:grid-cols-2 gap-5 sm:gap-6 ${
                  compactProjects.length >= 3 ? 'lg:grid-cols-3' : ''
                }`}
              >
                {compactProjects.map((project) => {
                  const primaryUrl = project.liveUrl || project.githubUrl || project.profileUrl;
                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="group flex flex-col rounded-2xl overflow-hidden bg-gradient-to-b from-[#10101a]/90 to-[#0a0a11]/95 border border-white/[0.085] hover:border-indigo-400/35 transition-all duration-300 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <div className="relative overflow-hidden border-b border-white/[0.07]">
                        {primaryUrl ? (
                          <a
                            href={primaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title}`}
                            className="block transition-transform duration-500 ease-out group-hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400/70"
                          >
                            <ProjectPreview type={project.previewType} compact />
                          </a>
                        ) : (
                          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <ProjectPreview type={project.previewType} compact />
                          </div>
                        )}
                      </div>

                      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                        <div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">
                            {project.category}
                          </span>
                          <h3 className="mt-1.5 text-xl font-bold tracking-tight text-zinc-100">
                            {primaryUrl ? (
                              <a
                                href={primaryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-indigo-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 rounded"
                              >
                                <span>{project.title}</span>
                                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-indigo-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                              </a>
                            ) : (
                              project.title
                            )}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-indigo-300/90">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm text-zinc-400 leading-[1.7]">
                            {project.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.highlights.map((hl) => (
                              <span
                                key={hl}
                                className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                              >
                                {hl}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-white/[0.03] border border-white/[0.07] px-2 py-0.5 font-mono text-[10.5px] text-zinc-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <ProjectActionButtons project={project} />
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
