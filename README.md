# Abhay Raj Singh Chouhan — Developer Portfolio

Modern dark-themed developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Responsive Dark Design**: Obsidian aesthetic inspired by Linear and Vercel with subtle architectural grid, ambient radial glow, glassmorphism, and spotlight hover cards.
- **Smooth Motion**: Framer Motion scroll reveals, staggered card entrances, magnetic CTA buttons, scroll-linked experience timeline, and full `prefers-reduced-motion` support.
- **Modular Content Architecture**: All portfolio data lives in `src/data/portfolioData.js` for effortless updates.
- **Project Showcase**: Category filter tabs, asymmetric featured & compact cards, custom coded miniature UI previews, and direct GitHub / Live Demo links.
- **Direct Contact & Resume**: One-click email copy, pre-filled Gmail / `mailto:` redirects, and direct PDF resume download/view.

## Project Structure

```text
public/
  Abhay_Raj_Singh_Chouhan_Resume.pdf
src/
  assets/
  components/
    ui/
      MagneticButton.jsx
      ResumeModal.jsx
      SectionHeading.jsx
      SpotlightCard.jsx
    About.jsx
    Achievements.jsx
    Contact.jsx
    Experience.jsx
    Footer.jsx
    Hero.jsx
    HeroVisual.jsx
    Navbar.jsx
    ProjectPreview.jsx
    Projects.jsx
    Skills.jsx
  data/
    portfolioData.js
  App.jsx
  index.css
  main.jsx
```

## Customization

- **Portfolio Content & Links**: Edit `src/data/portfolioData.js`
- **Resume PDF**: Replace `public/Abhay_Raj_Singh_Chouhan_Resume.pdf` (and update `resumeUrl` / `resumeFileName` in `src/data/portfolioData.js` if renamed)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
