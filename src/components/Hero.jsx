import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Code2, Mail, ChevronDown, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import MagneticButton from './ui/MagneticButton';
import HeroVisual from './HeroVisual';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Subtle hero focal glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-indigo-600/[0.12] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-sky-500/[0.08] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column — Editorial copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left"
          >
            {/* Availability pill */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.035] border border-white/[0.1] px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{personalInfo.badge}</span>
              </span>
            </motion.div>

            {/* Name & micro intro */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs sm:text-[13px] tracking-wide text-indigo-300/90 mb-3"
            >
              {personalInfo.name} · {personalInfo.roleLine}
            </motion.p>

            {/* Display Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-[2.45rem] sm:text-5xl lg:text-[3.65rem] xl:text-[4rem] font-extrabold tracking-[-0.04em] leading-[1.05]"
            >
              <span className="block text-metallic">
                {personalInfo.headlineLines[0]}
              </span>
              <span className="block text-metallic">
                {personalInfo.headlineLines[1]}
              </span>
              <span className="block text-accent-gradient">
                {personalInfo.headlineLines[2]}
              </span>
            </motion.h1>

            {/* Summary */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-sm sm:text-base lg:text-[1.05rem] text-zinc-400 leading-[1.72]"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                as="a"
                href="#projects"
                variant="primary"
                className="px-6 py-3 text-sm"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                as="a"
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                variant="secondary"
                className="px-5 py-3 text-sm"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#contact"
                variant="ghost"
                className="px-4 py-3 text-sm border border-white/[0.08]"
              >
                <span>Get in Touch</span>
              </MagneticButton>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center gap-2.5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mr-1.5">
                Connect
              </span>
              {personalInfo.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || Mail;
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.isPlaceholder ? `${social.label} (update URL in portfolioData.js)` : social.label}
                    className="group flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-indigo-400/40 hover:bg-indigo-500/10 transition-all duration-200"
                  >
                    <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right column — Abstract engineering visual */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* Subtle scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="hidden md:flex justify-center mt-14 lg:mt-16"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
