import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Code2,
  ExternalLink,
  Download,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { contactData, personalInfo } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import MagneticButton from './ui/MagneticButton';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

const QUICK_TOPICS = [
  {
    label: 'SDE / SWE Intern Role',
    subject: 'SDE / Software Engineering Intern Opportunity',
  },
  {
    label: 'Project Collaboration',
    subject: 'Project Collaboration Inquiry',
  },
  {
    label: 'General Inquiry',
    subject: 'Hello Abhay — Quick Question',
  },
];

function buildGmailHref(subject) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personalInfo.email
  )}&su=${encodeURIComponent(subject)}`;
}

function buildMailtoHref(subject) {
  return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}`;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 mb-14"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column — Direct contact info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={contactData.eyebrow}
              title={contactData.title}
              titleAccent={contactData.titleAccent}
              subtitle={contactData.description}
            />

            <div className="mt-8 space-y-3">
              {/* Copyable email card */}
              <SpotlightCard accent="indigo" className="p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 border border-indigo-400/20 text-indigo-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-zinc-100 group-hover:text-white truncate">
                      {personalInfo.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white/[0.05] border border-white/[0.09] px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </SpotlightCard>

              {/* Phone & Location row */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="rounded-2xl bg-white/[0.025] border border-white/[0.075] p-4 flex items-center gap-3 hover:border-white/[0.16] transition-colors"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 border border-sky-400/20 text-sky-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      Phone
                    </p>
                    <p className="text-xs font-medium text-zinc-200 truncate">
                      {personalInfo.phone}
                    </p>
                  </div>
                </a>

                <div className="rounded-2xl bg-white/[0.025] border border-white/[0.075] p-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 border border-emerald-400/20 text-emerald-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      Location
                    </p>
                    <p className="text-xs font-medium text-zinc-200 truncate">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {personalInfo.socials
                .filter((s) => s.id !== 'email')
                .map((social) => {
                  const Icon = SOCIAL_ICONS[social.id] || ExternalLink;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/[0.08] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white hover:border-indigo-400/35 hover:bg-indigo-500/10 transition-all duration-200"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
            </div>
          </div>

          {/* Right column — Direct Email Redirect & Resume Download */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard accent="violet" className="p-6 sm:p-8 flex flex-col gap-7">
              {/* Direct Email CTA block */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-400/20 px-3 py-1 font-mono text-[10.5px] text-emerald-300 mb-4">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                  Open for SDE &amp; Intern Roles
                </span>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100">
                  Start a conversation
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed max-w-lg">
                  Choose how you&apos;d like to reach out — opens straight to your inbox with my email pre-filled.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <MagneticButton
                    as="a"
                    href={buildGmailHref('Portfolio Inquiry')}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="px-6 py-3 text-sm w-full sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email via Gmail</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    as="a"
                    href={buildMailtoHref('Portfolio Inquiry')}
                    variant="secondary"
                    className="px-6 py-3 text-sm w-full sm:w-auto"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Mail App</span>
                  </MagneticButton>
                </div>

                {/* Quick-subject redirect pills */}
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 mb-2.5">
                    Quick compose via Gmail
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((topic) => (
                      <a
                        key={topic.label}
                        href={buildGmailHref(topic.subject)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:border-indigo-400/35 hover:bg-indigo-500/10 transition-all duration-200"
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight className="h-3 w-3 text-zinc-500 group-hover:text-indigo-300 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Resume Download block */}
              <div className="pt-6 border-t border-white/[0.07]">
                <div className="rounded-2xl bg-white/[0.025] border border-white/[0.08] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-100 truncate">
                        {personalInfo.resumeFileName}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500 mt-0.5 truncate">
                        PDF · B.Tech IT, {personalInfo.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={personalInfo.resumeUrl}
                      download={personalInfo.resumeFileName}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-100 text-zinc-950 px-4 py-2 text-xs font-semibold hover:bg-white transition-all duration-200 shadow-[0_6px_18px_-8px_rgba(129,140,248,0.5)] flex-1 sm:flex-initial"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Resume</span>
                    </a>
                    <a
                      href={personalInfo.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.1] hover:text-white transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>View PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
