/* =============================================
   ABHAY RAJ SINGH CHOUHAN – PORTFOLIO JS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── CURSOR GLOW ──────────────────────────────
  const cursorGlow = document.getElementById('cursorGlow');
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  });

  // ── NAVBAR SCROLL ────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNavLink();
  });

  // ── HAMBURGER MENU ───────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close menu on nav link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // ── ACTIVE NAV LINK ──────────────────────────
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 120;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }

  // ── TYPEWRITER EFFECT ────────────────────────
  const roles = [
    'Full Stack Developer',
    'ML Engineer',
    'Python Developer',
    'React Developer',
    'AI Enthusiast',
    'Problem Solver'
  ];
  const dynamicEl = document.getElementById('roleDynamic');
  let roleIndex = 0, charIndex = 0, isDeleting = false;

  function typewrite() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      dynamicEl.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      dynamicEl.textContent = current.substring(0, charIndex);
    }

    let delay = isDeleting ? 60 : 100;
    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
      delay      = 300;
    }
    setTimeout(typewrite, delay);
  }
  typewrite();

  // ── SCROLL REVEAL ────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  // Add reveal class to key elements
  const revealTargets = [
    '.about-card', '.skill-category', '.timeline-item',
    '.project-card', '.edu-card', '.ach-item',
    '.contact-item', '.social-btn', '.courses-col',
    '.section-header', '.about-right'
  ];
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  });

  // ── PROJECT FILTER ───────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);

        if (show) {
          // Re-trigger animation
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        }
      });
    });
  });

  // ── CONTACT FORM ─────────────────────────────
  const contactForm  = document.getElementById('contactForm');
  const formSuccess  = document.getElementById('formSuccess');
  const submitBtn    = document.getElementById('formSubmit');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btnText = submitBtn.querySelector('.btn-text');
    const btnIcon = submitBtn.querySelector('.btn-icon');

    btnText.textContent = 'Sending...';
    btnIcon.textContent = '⏳';
    submitBtn.disabled  = true;

    // Simulate sending (replace with real API call later)
    setTimeout(() => {
      formSuccess.classList.add('visible');
      contactForm.reset();
      btnText.textContent = 'Send Message';
      btnIcon.textContent = '🚀';
      submitBtn.disabled  = false;
      setTimeout(() => formSuccess.classList.remove('visible'), 5000);
    }, 1500);
  });

  // ── SCROLL INDICATOR ─────────────────────────
  const scrollIndicator = document.getElementById('scrollIndicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
    window.addEventListener('scroll', () => {
      scrollIndicator.style.opacity = window.scrollY > 100 ? '0' : '1';
    });
  }

  // ── STAT COUNTER ANIMATION ───────────────────
  function animateCounter(el, target, suffix = '') {
    const duration = 1500;
    const step     = target / (duration / 16);
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      const display = Number.isInteger(target) ? Math.floor(current) : current.toFixed(2);
      el.textContent = display + suffix;
    }, 16);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll('.stat-number');
        statNumbers.forEach(el => {
          const text = el.textContent.trim();
          if (text.includes('+')) {
            animateCounter(el, parseFloat(text), '+');
          } else if (text.includes('%')) {
            animateCounter(el, parseFloat(text), '%');
          } else {
            animateCounter(el, parseFloat(text), '');
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ── SMOOTH ANCHOR SCROLL (override) ──────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── SKILL TAG HOVER STAGGER ──────────────────
  document.querySelectorAll('.skill-category').forEach(cat => {
    const tags = cat.querySelectorAll('.skill-tag');
    tags.forEach((tag, i) => {
      tag.style.transitionDelay = `${i * 30}ms`;
    });
    cat.addEventListener('mouseenter', () => {
      tags.forEach(tag => tag.style.transitionDelay = '0ms');
    });
  });

  // ── DYNAMIC YEAR IN FOOTER ───────────────────
  const footerSub = document.querySelector('.footer-sub');
  if (footerSub) {
    footerSub.textContent = `${new Date().getFullYear()} – Made with ❤️ in Indore, India`;
  }

  // ── PARTICLE BACKGROUND (subtle) ─────────────
  const canvas  = document.createElement('canvas');
  const ctx     = canvas.getContext('2d');
  canvas.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 0; opacity: 0.4;
  `;
  document.body.prepend(canvas);

  let particles = [];
  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * canvas.width;
      this.y     = Math.random() * canvas.height;
      this.size  = Math.random() * 1.5 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.speedY = (Math.random() - 0.5) * 0.2;
      this.alpha  = Math.random() * 0.4 + 0.1;
      this.color  = Math.random() > 0.5 ? '139, 92, 246' : '6, 182, 212';
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.fill();
    }
  }

  const PARTICLE_COUNT = 80;
  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ── INITIAL ACTIVE NAV ───────────────────────
  updateActiveNavLink();
});
