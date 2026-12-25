# Kumari Vrishti — AI Developer Portfolio

An editorial, streaming-series-inspired personal portfolio for **Kumari Vrishti** (`AI Developer | Python | Machine Learning`), built with Next.js, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis, and Three.js.

## Overview

- **Identity & Aesthetic**: Deep obsidian (`#090909`), deep wine (`#35131F`), burgundy (`#762D43`), muted rose (`#A66A74`), champagne gold (`#C5A47E`), warm ivory (`#F3EAE0`), and stone grey (`#96908D`), paired with `Cormorant Garamond`, `Inter`, and `Space Mono`.
- **Interactive Sections**:
  - Cinematic opening reveal & profile entrance
  - Split editorial Hero with mouse-responsive portrait & subtle Three.js atmosphere (`HeroPortraitScene`)
  - Developer Reel (`PlayIntroModal`) highlighting background, internships, projects, and community leadership
  - `01 — About` with academic credentials (B.Tech CSE, VGI Greater Noida, AKTU `2023–2027`)
  - `02 — Selected Originals`: pinned horizontal project rail + full project detail modals for verified GitHub and resume projects (including **KnowVault AI**, **SentinalX**, **MaaHive**, **RankScope AI Enterprise**, **RankPulse SEO Analyzer**, **ResearchMate AI**, **Sentiment Analyzer**, and more)
  - `03 — Technical Skills`: interactive 3D Skill Constellation (`ConstellationCanvas`) and category explorer mapped to actual project usage
  - `04 — Professional Journey`: chronological four-season arc (`Foundations`, `Exploration`, `Engineering`, `What's Next`) and verified internship timeline (**Labmentix**, **The Developers Arena**, **DigiCaptain Technologies Pvt. Ltd.**)
  - `05 — Leadership & Achievements`: Entrepreneurship Cell VGI, Nerds Room, Noida Buildathon, NEC 2025, HackIndia 2025, SIH 2026 (`SIH26001`), open-source mentoring, and verified certifications
  - `06 — Resume` & `07 — Contact`: structured Curriculum Vitae viewer and direct contact composer (`vrishtikumari80@gmail.com`)

## Technology Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Animation & Scroll**: GSAP + ScrollTrigger, Framer Motion, Lenis
- **3D & Icons**: Three.js, `@react-three/fiber`, `@react-three/drei`, Lucide React

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Run verification checks and create a production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

> **Resume PDF Note**: Place `Kumari_Vrishti_AI_Developer_Resume_tex.pdf` in `public/` to enable embedded PDF preview and direct PDF download via `/api/resume-status`.
