# Godson Arockia Raj A — Portfolio

A premium, interactive personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion**, generated automatically from the resume content.

## Design concept

A "blueprint & solder" theme: deep ink-navy paired with an amber/copper accent and a teal signal color, with `Space Grotesk` for display type, `Inter` for body copy, and `JetBrains Mono` for terminal-flavored eyebrow labels (`$ whoami`, `$ cat skills.json`). Experience and education are presented as a git-commit-style log rather than generic numbered steps.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL in your browser. The dev server supports hot reload.

## Build for production

```bash
npm run build
npm run preview
```

The optimized site is output to `dist/`.

## Project structure

```
src/
  assets/            profile photo
  components/        all UI sections (Navbar, Hero, About, Skills, ...)
  data/               portfolioData.js — all resume content in one place
  hooks/             useTheme, useActiveSection
  App.jsx
  main.jsx
  index.css
public/
  Godson_Arockia_Raj_Resume.pdf   resume served for the "Download Resume" button
  favicon.svg
```

## Editing content

All resume-derived content (name, skills, projects, experience, education, achievements, contact info) lives in `src/data/portfolioData.js`. Update that one file to change anything on the site.

## Notes

- Dark/light mode defaults to the visitor's OS preference and toggles via the navbar switch.
- The contact form opens the visitor's email client (`mailto:`) with the message pre-filled, since the site has no backend. Swap in a form service (e.g. Formspree) or your own API if you want it submitted directly.
- Reduced-motion preferences are respected automatically.
