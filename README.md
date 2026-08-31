# THREE•DOT — Engineering & AI Systems Partner

<div align="center">

![ThreeDot Logo](public/three-dot-logo.png)

**Human-centered digital systems, engineered to scale cleanly.**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.16-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15.0-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-black?style=for-the-badge)](https://lenis.darkroom.engineering/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

[Live Demo](https://threedot.tech) • [Report Bug](https://github.com/TCUNIVERSAL/ThreeDot-website/issues) • [Request Feature](https://github.com/TCUNIVERSAL/ThreeDot-website/issues)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Getting Started (Manual Setup)](#-getting-started-manual-setup)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running Locally](#running-locally)
  - [Building for Production](#building-for-production)
  - [Previewing the Build](#previewing-the-build)
- [Project Architecture & Directory Structure](#-project-architecture--directory-structure)
- [Design System & Theme Tokens](#-design-system--theme-tokens)
- [Pages & Routing](#-pages--routing)
- [Deployment](#-deployment)
- [Troubleshooting & Common Issues](#-troubleshooting--common-issues)
- [Team & Contact](#-team--contact)

---

## 🌟 Overview

**THREE•DOT** is a high-performance web platform built for an elite digital engineering and AI systems studio. The platform combines luxury editorial aesthetics (parchment surfaces, crisp typography, and warm gold metallic accents) with cutting-edge 3D interactive perspectives and kinetic scroll animations.

We architect high-performance web products, custom integrations, autonomous AI systems, and enterprise data infrastructure for modern organizations worldwide.

---

## ✨ Key Features

* **3D Perspective Radial Hero Carousel**: Staggered text reveal with smooth vanish crossfade into a continuous 3D orbiting card cylinder.
* **Scroll-Driven Horizontal Showcase**: Pinned viewport with horizontal scroll progress and card entrance transforms powered by GSAP ScrollTrigger.
* **Live Studio Operating Status**: Real-time India (IST) clock with dynamic open/closed office status badges and SLA metrics.
* **Seamless Dark / Light Mode**: Instant theme switching with custom CSS color tokens and `localStorage` persistence.
* **Smooth Inertia Scrolling**: Unified momentum-based scrolling powered by `@studio-freight/lenis`.
* **Multi-Page Routing**: Complete client-side SPA routing (`Home`, `Work`, `Services`, `About`, `Process`, `Insights`, `Contact`).
* **Direct WhatsApp Team Routing**: Interactive contact modal with direct links to core engineering leads.
* **Kinetic Typography & Micro-Interactions**: Scatter hover text, infinite marquees, rotating stamps, and glassmorphic card surfaces.

---

## 🛠 Tech Stack

### Core Framework
* **[React 18](https://react.dev/)** — Component-driven declarative UI framework.
* **[Vite 6](https://vitejs.dev/)** — Next-generation blazing fast build tool and dev server with HMR.
* **[React Router DOM v7](https://reactrouter.com/)** — Declarative client-side routing.

### Motion & Physics
* **[GSAP (GreenSock)](https://greensock.com/)** & **`@gsap/react`** — High-performance timelines and scroll-driven animations.
* **[Lenis](https://lenis.darkroom.engineering/)** — Lightweight momentum smooth scrolling.

### Styling & UI
* **[Tailwind CSS](https://tailwindcss.com/)** — Custom utility configuration for fonts, colors, and layout.
* **[Lucide React](https://lucide.dev/)** — Modern and consistent icon set.
* **[clsx](https://github.com/lukeed/clsx)** & **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** — Safe dynamic class utilities.

---

## 🚀 Getting Started (Manual Setup)

Follow these step-by-step instructions to run the project manually on your local machine.

### Prerequisites

Ensure you have the following installed on your machine:
* **[Node.js](https://nodejs.org/)** (v18.0.0 or higher recommended, e.g. Node 20 LTS)
* **npm** (v9.0.0+), **pnpm**, or **yarn**
* **Git**

Verify your Node.js and npm versions:
```bash
node -v
npm -v
```

---

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/TCUNIVERSAL/ThreeDot-website.git
   ```

2. **Navigate to the project root:**
   ```bash
   cd ThreeDot-website
   # or cd three_dot
   ```

3. **Switch to your working branch (optional):**
   ```bash
   git checkout Vishwas
   ```

4. **Install project dependencies:**
   ```bash
   npm install
   ```

---

### Running Locally

Start the local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Once started, open your web browser and navigate to:
```
http://localhost:5173
```
*(or the local port shown in your terminal, e.g. `http://localhost:3000`)*

---

### Building for Production

To create an optimized, minified production build:

```bash
npm run build
```

The compiled output will be generated inside the `/dist` folder.

---

### Previewing the Build

To test and preview the production build locally before deploying:

```bash
npm run preview
```

---

## 📂 Project Architecture & Directory Structure

```
three_dot/
├── public/                       # Static public assets
│   ├── what-we-engineer/         # Showcase project photography & assets
│   ├── creation-bg.jpg           # Ambient background texture
│   └── three-dot-logo.png        # Brand logo
├── src/
│   ├── assets/                   # Bundled UI assets
│   ├── components/               # Reusable UI & section components
│   │   ├── About.jsx             # About summary statement
│   │   ├── AnimatedCounter.jsx   # Numerical ticker animation
│   │   ├── ContactModal.jsx      # WhatsApp routing & contact modal dialog
│   │   ├── CylinderShowcase.jsx  # Horizontal scroll-driven project showcase
│   │   ├── FinalCTA.jsx          # Bottom conversion banner
│   │   ├── Footer.jsx            # Studio footer with live IST timezone clock
│   │   ├── Hero.jsx              # 3D orbiting cylinder & kinetic headline
│   │   ├── HoverImagePreview.jsx # Interactive cursor-following thumbnail previews
│   │   ├── InfiniteMarquee.jsx   # Continuous marquee ribbon ticker
│   │   ├── Locations.jsx         # India HQ studio operating status & quote
│   │   ├── Navbar.jsx            # Sticky blurred navigation & theme toggle
│   │   ├── OfficeStatus.jsx      # Live office availability status badge
│   │   ├── PageTransition.jsx    # Smooth page route transition wrapper
│   │   ├── Preloader.jsx         # Initial page load branded animation
│   │   ├── ProblemSection.jsx    # Business bottlenecks vs. engineering solutions
│   │   ├── ProjectShowcase.jsx   # Interactive flagship SaaS system tabs
│   │   ├── RotatingStamp.jsx     # Interactive circular spinning stamp badge
│   │   ├── ScatterText.jsx       # Kinetic scatter letter hover interaction
│   │   ├── ScrollToTop.jsx       # Automatic scroll reset on route navigation
│   │   ├── Services.jsx          # Core service capability modules
│   │   ├── WhatWeEngineer.jsx    # Core engineering pillars
│   │   └── WhyThreeDot.jsx       # 4-stage delivery execution framework
│   ├── pages/                    # Multi-page application views
│   │   ├── About.jsx             # /about
│   │   ├── Contact.jsx           # /contact
│   │   ├── Home.jsx              # / (Landing page)
│   │   ├── Insights.jsx          # /insights
│   │   ├── Process.jsx           # /process
│   │   ├── Services.jsx          # /services
│   │   └── Work.jsx              # /work
│   ├── App.jsx                   # Root layout, Lenis provider & route switch
│   ├── index.css                 # Global CSS variables, typography & utility tokens
│   └── main.jsx                  # React DOM initialization
├── index.html                    # Root HTML document & Google Fonts imports
├── package.json                  # Dependencies & script commands
├── postcss.config.js             # PostCSS plugins
├── tailwind.config.js            # Tailwind theme customization
├── vercel.json                   # SPA client-side rewrite rules
└── vite.config.js                # Vite build and plugin configuration
```

---

## 🎨 Design System & Theme Tokens

The site utilizes a luxury editorial color palette tailored via CSS custom variables in `src/index.css`:

| Token | Light Mode Value | Dark Mode Value | Usage |
| :--- | :--- | :--- | :--- |
| `--parchment` | `#f6f3ed` | `#111315` | Main document background |
| `--parchment-card` | `#ffffff` | `#181a1c` | Elevated card surfaces |
| `--charcoal` | `#111315` | `#f6f3ed` | Primary headline & typography |
| `--gold` | `#b88628` | `#d7a03a` | Brand highlight & accent |
| `--slate` | `#55575b` | `#a3a099` | Body text & subtitles |
| `--line` | `#e2ddd5` | `rgba(255,255,255,0.1)` | Subtle card borders & dividers |

### Typography
* **Headings**: `Manrope` (200–800 variable weight)
* **Body**: `DM Sans` (100–1000 variable weight)
* **Monospace / Badges**: `Space Mono` (`font-mono`)

---

## 🧭 Pages & Routing

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Complete agency showcase, 3D hero, and interactive projects |
| `/work` | `Work` | Detailed archive of client systems and case studies |
| `/services` | `Services` | Full breakdown of AI, automation, and software services |
| `/about` | `About` | Studio philosophy, team identity, and engineering principles |
| `/process` | `Process` | 4-step diagnostic-to-deployment execution roadmap |
| `/insights` | `Insights` | Technical engineering articles, AI research, and architecture notes |
| `/contact` | `Contact` | Full contact form, team direct links, and project estimation |

---

## 🌐 Deployment

### Deploying to Vercel (Recommended)

1. Push your latest code to GitHub:
   ```bash
   git push -u origin Vishwas
   ```
2. Link your repository on [Vercel](https://vercel.com).
3. Select **Vite** as the framework preset.
4. Set Build Command: `npm run build` and Output Directory: `dist`.
5. Deploy. The included `vercel.json` ensures all client-side routes redirect to `/index.html`.

---

## ❓ Troubleshooting & Common Issues

### 1. Large Media File Push Rejections (`GH001`)
* **Issue:** GitHub blocks pushes containing files larger than 100 MB (e.g. `.mp4` recordings).
* **Fix:** Ensure video files are ignored in `.gitignore` or stored on external cloud storage / CDN.

### 2. Node / Dependency Version Conflicts
* **Issue:** Dependency tree warnings during `npm install`.
* **Fix:** Use Node.js 18+ or 20+ LTS, then run:
  ```bash
  npm install --legacy-peer-deps
  ```

### 3. Port in Use
* If port `5173` or `3000` is already in use, Vite will automatically switch to the next available port (e.g. `5174`).

---

## 👥 Team & Contact

**ThreeDot Software Solutions**  
*HQ: Gujarat, India*

* **Vatsal Vachhani** — Engineering & AI Architecture
* **Vishwas Chaudhary** — Lead Systems & Frontend Engineering
* **Dhruvil Patel** — Product & Business Operations

Connect with us: [threedot.tech](https://threedot.tech) • Direct WhatsApp inquiries available via the website contact modal.

---

<div align="center">
  <sub>Built with precision by the THREE•DOT Engineering Team. © 2026 All Rights Reserved.</sub>
</div>
