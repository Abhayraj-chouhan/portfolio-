import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Elevate navbar surface on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 transition-all duration-300">
      <div className={`mx-auto max-w-6xl transition-all duration-300 ${scrolled ? 'pt-3' : 'pt-5'}`}>
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-5 transition-all duration-300 ${
            scrolled
              ? 'py-2.5 bg-[#09090f]/82 backdrop-blur-xl border border-white/[0.09] shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)]'
              : 'py-3 bg-[#09090f]/40 backdrop-blur-md border border-white/[0.05]'
          }`}
        >
          {/* Logo / Brand */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-sky-400/20 border border-white/[0.14] font-mono text-xs font-semibold text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform duration-200 group-hover:scale-105">
              {personalInfo.brandMark}
            </span>
            <span className="font-mono text-[13px] font-medium tracking-tight text-zinc-200 group-hover:text-white transition-colors">
              {personalInfo.brandLabel}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.025] border border-white/[0.05] p-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    className={`relative z-10 block px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-white/[0.09] border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 text-zinc-950 px-3.5 py-1.5 text-[13px] font-semibold hover:bg-white transition-all duration-200 shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_8px_24px_-10px_rgba(129,140,248,0.45)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.08] text-zinc-200 hover:bg-white/[0.1] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[76px] z-30 bg-black/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-40 mx-auto mt-2 max-w-6xl rounded-2xl bg-[#0b0b12]/95 backdrop-blur-2xl border border-white/[0.1] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.85)] md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, idx) => {
                  const isActive = activeId === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => handleNavClick(link.id)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-indigo-500/15 text-white border border-indigo-400/25'
                            : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white border border-transparent'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-3 pt-3 border-t border-white/[0.07]">
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-100 text-zinc-950 px-4 py-2.5 text-sm font-semibold hover:bg-white transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
