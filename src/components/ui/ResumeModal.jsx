import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  Briefcase,
  Trophy,
  FileText,
  ArrowUpRight,
  Github,
  Linkedin,
  Code2,
} from 'lucide-react';
import {
  personalInfo,
  experienceData,
  projectsData,
  achievementsData,
} from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0b0b12] border border-white/[0.1] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0b0b12]/90 backdrop-blur-xl border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 id="resume-modal-title" className="text-sm font-semibold text-zinc-100">
                    Resume Summary
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono">
                    {personalInfo.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Contact bar */}
              <div className="space-y-3 pb-5 border-b border-white/[0.06]">
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-zinc-200 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-indigo-400" />
                    {personalInfo.email}
                  </a>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-zinc-200 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-indigo-400" />
                    {personalInfo.phone}
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    {personalInfo.location}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.socials
                    .filter((s) => s.id !== 'email')
                    .map((social) => {
                      const Icon =
                        social.id === 'github'
                          ? Github
                          : social.id === 'linkedin'
                            ? Linkedin
                            : Code2;
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:text-white hover:border-indigo-400/35 hover:bg-indigo-500/10 transition-colors"
                        >
                          <Icon className="h-3 w-3 text-indigo-300" />
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-zinc-500" />
                        </a>
                      );
                    })}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-indigo-300 mb-3">
                  <Briefcase className="h-3.5 w-3.5" />
                  Experience
                </h4>
                {experienceData.items
                  .filter((i) => i.type === 'Internship')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-zinc-100">
                          {item.role} — <span className="text-zinc-300 font-normal">{item.organization}</span>
                        </p>
                        <span className="text-[11px] font-mono text-zinc-500">{item.duration}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-zinc-400 leading-relaxed list-disc pl-4">
                        {item.highlights.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>

              {/* Education */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-indigo-300 mb-3">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </h4>
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-zinc-100">{personalInfo.institution}</p>
                    <span className="text-[11px] font-mono text-zinc-500">{personalInfo.graduation}</span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    {personalInfo.degree} · CGPA {personalInfo.cgpa}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    Divya Convent, Indore (MP Board) · Class 12th — 82.40% (2023)
                  </p>
                </div>
              </div>

              {/* Key Projects */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-indigo-300 mb-3">
                  Key Projects
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {projectsData.items.slice(0, 4).map((proj) => {
                    const projectUrl = proj.liveUrl || proj.githubUrl;
                    return projectUrl ? (
                      <a
                        key={proj.id}
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-indigo-400/35 hover:bg-indigo-500/[0.05] p-3.5 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-zinc-100 group-hover:text-indigo-200 transition-colors">
                            {proj.title}
                          </p>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-indigo-300 transition-colors" />
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                          {proj.subtitle}
                        </p>
                      </a>
                    ) : (
                      <div
                        key={proj.id}
                        className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-3.5"
                      >
                        <p className="text-xs font-semibold text-zinc-100">{proj.title}</p>
                        <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                          {proj.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-indigo-300 mb-3">
                  <Trophy className="h-3.5 w-3.5" />
                  Achievements &amp; Certifications
                </h4>
                <ul className="space-y-1.5 text-xs text-zinc-400 list-disc pl-4">
                  {achievementsData.items.map((ach) => (
                    <li key={ach.id}>
                      <span className="text-zinc-200 font-medium">{ach.title}:</span> {ach.subtitle}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Helpful setup note */}
              <div className="rounded-xl bg-indigo-500/[0.07] border border-indigo-400/20 px-4 py-3 text-xs text-indigo-200/90 leading-relaxed">
                Want direct PDF downloads? Drop your file at{' '}
                <code className="font-mono text-[11px] bg-black/40 px-1.5 py-0.5 rounded text-indigo-300">
                  public/resume.pdf
                </code>{' '}
                and set{' '}
                <code className="font-mono text-[11px] bg-black/40 px-1.5 py-0.5 rounded text-indigo-300">
                  resumeUrl: '/resume.pdf'
                </code>{' '}
                in{' '}
                <code className="font-mono text-[11px] bg-black/40 px-1.5 py-0.5 rounded text-indigo-300">
                  src/data/portfolioData.js
                </code>
                .
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
