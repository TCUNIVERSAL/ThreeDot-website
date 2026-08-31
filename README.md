# ThreeDot Software Solutions — Web Platform

> **Official Website & Digital Showcase for ThreeDot Software Solutions**  
> *"We turn business problems into working systems."*

---

## 📖 Table of Contents
1. [Overview & Project Purpose](#-overview--project-purpose)
2. [Tech Stack & Dependencies](#-tech-stack--dependencies)
3. [Architecture & Directory Structure](#-architecture--directory-structure)
4. [Design System & Theme Tokens](#-design-system--theme-tokens)
5. [Component Map & Breakdown](#-component-map--breakdown)
6. [AI Agent & Model Guidance (Editing & Customization)](#-ai-agent--model-guidance-editing--customization)
7. [Manual Installation & Run Guide](#-manual-installation--run-guide)
8. [Deployment Guide](#-deployment-guide)
9. [MCP Integration Notes](#-mcp-integration-notes)

---

## 🌟 Overview & Project Purpose

**ThreeDot Software Solutions** is a modern, high-performance, single-page marketing and product showcase website built for an AI and software development agency. The website showcases custom software development services, AI innovations, automation engines, and flagship SaaS products.

### Key Highlights
* **Luxury Editorial Aesthetics**: Modern parchment background (`#f6f3ed`), crisp charcoal typography (`#111315`), and warm metallic gold accents (`#b88628`).
* **High-Fidelity Animations**: Kinetic typography via **GSAP** (`SplitText`), momentum smooth scrolling powered by **Lenis**, and responsive interactive mockups.
* **Conversion-Driven**: Instant WhatsApp team routing for founders/leads and responsive contact modals.
* **Mobile-First & Responsive**: Tailored multi-column grid layouts for desktop and optimized single-column flows for mobile devices.

---

## 🛠 Tech Stack & Dependencies

### Core Framework & Build Tools
| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **React** | `^18.3.1` | Declarative component UI library |
| **React DOM** | `^18.3.1` | DOM renderer for React |
| **Vite** | `^6.0.3` | Next-generation ultra-fast frontend build tool and dev server |
| **React Router DOM** | `^6.28.0` | Client-side routing foundation |

### Styling & Design
| Library | Version | Purpose |
| :--- | :--- | :--- |
| **Tailwind CSS** | `^3.4.16` | Utility-first CSS framework with custom theme extension |
| **PostCSS** & **Autoprefixer** | `^8.4.49` / `^10.4.20` | CSS preprocessing and vendor prefixing |
| **clsx** & **tailwind-merge** | `^2.1.1` / `^2.5.5` | Dynamic, conflict-free class name composition |
| **Lucide React** | `^1.16.0` | Modern, lightweight SVG icon system |

### Motion & Smooth Scrolling
| Library | Version | Purpose |
| :--- | :--- | :--- |
| **Lenis (`lenis/react`)** | `^1.3.26` | Momentum-based smooth scroll provider |
| **GSAP (GreenSock)** | `^3.15.0` | High-performance animation engine |
| **@gsap/react** | `^2.1.2` | React hooks & context lifecycle integration for GSAP |

---

## 📁 Architecture & Directory Structure

```
three_dot/
├── .agents/                      # AI Agent & MCP configurations (ignored in git)
│   └── mcp_config.json           # Local MCP server configurations (e.g., Figma token)
├── public/                       # Static public assets served directly
│   ├── creation-bg.jpg           # Ambient background texture overlay
│   └── three-dot-logo.png        # Official ThreeDot brand mark
├── src/
│   ├── assets/                   # Bundled assets & images
│   │   └── three-dot-logo.png
│   ├── components/               # Modular UI section components
│   │   ├── About.jsx             # Agency vision & identity statement
│   │   ├── ContactModal.jsx      # WhatsApp direct routing & inquiry form modal
│   │   ├── FinalCTA.jsx          # Bottom conversion spotlight banner
│   │   ├── Footer.jsx            # Dark minimalist footer with direct contacts
│   │   ├── Hero.jsx              # Responsive split-column hero with kinetic typography
│   │   ├── Navbar.jsx            # Sticky frosted navigation with brand & action buttons
│   │   ├── ProblemSection.jsx    # Realities of modern business operations
│   │   ├── ProjectShowcase.jsx   # Interactive flagship product & SaaS interactive demos
│   │   ├── Services.jsx          # Marquee & feature cards for service offerings
│   │   ├── SplitText.jsx         # Custom GSAP character & word splitting animation
│   │   └── WhyThreeDot.jsx       # 4-step execution framework
│   ├── pages/
│   │   └── Home.jsx              # Main landing page assembling all components & modal state
│   ├── App.jsx                   # Root application wrapper with Lenis smooth scroll
│   ├── index.css                 # Global CSS, CSS variables, fonts, and custom utilities
│   └── main.jsx                  # React DOM entry point
├── index.html                    # Root HTML document with Google Fonts imports
├── package.json                  # Scripts, project dependencies & metadata
├── postcss.config.js             # PostCSS plugin configurations
├── tailwind.config.js            # Custom color palette, fonts, and keyframes
├── vercel.json                   # Vercel deployment rewrite rules for SPA routing
└── vite.config.js                # Vite build and React plugin configuration
```

---

## 🎨 Design System & Theme Tokens

### 1. Color Palette
Defined in [`tailwind.config.js`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/tailwind.config.js) and [`src/index.css`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/index.css):

| Token Name | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--parchment` | `#f6f3ed` | Primary page background |
| `--parchment-card` | `#ffffff` | Elevated card surfaces |
| `--parchment-subtle` | `#ece7de` | Muted card backgrounds / borders |
| `--charcoal` | `#111315` | Primary headings, dark buttons, text |
| `--charcoal-2` | `#24272a` | Secondary dark tone |
| `--gold` | `#b88628` / `#d7a03a` | Brand accent, active states, highlights |
| `--gold-light` | `#f1c76d` / `#d4a038` | Hover glows, subtle highlights |
| `--gold-dark` | `#8c6218` / `#9e6a18` | Shadow tints and gradient borders |
| `--slate` | `#55575b` | Body copy and subheadings |
| `--line` | `#e2ddd5` | Subtle container borders and dividers |

### 2. Typography
Loaded in [`index.html`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/index.html) via Google Fonts:
* **Headings**: `Manrope` (Variable font: 200–800) — Bold, geometric, modern.
* **Body / UI**: `DM Sans` (Variable font: 100–1000) — High legibility.
* **Monospace / Eyebrows**: `Space Mono` (`font-mono`) — Technical badge labels.

### 3. Key Utility Classes
* `.eyebrow`: Gold uppercase mono subtitle (`text-[11px] font-bold tracking-[0.22em] uppercase font-mono`).
* `.button-primary`: Dark pill button with hover gold glow (`bg-[#111315] hover:bg-[#b88628] rounded-full`).
* `.button-secondary`: Crisp white border pill button (`border border-[#e2ddd5] bg-white`).
* `.animate-marquee-slow`: 38-second infinite smooth marquee for solutions ticker.

---

## 🧩 Component Map & Breakdown

### 1. [`src/App.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/App.jsx)
Initializes `<ReactLenis>` as the root scrolling provider with `lerp: 0.08` and `duration: 1.2` for weighted momentum scrolling.

### 2. [`src/pages/Home.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/pages/Home.jsx)
Central layout orchestrator:
* Manages global `contactModalOpen` modal state and passes `handleOpenContact` down to children.
* Renders the static ambient texture background (`/creation-bg.jpg`).
* Sequentially stacks page sections in semantic order.

### 3. [`src/components/Navbar.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/Navbar.jsx)
Sticky glassmorphism header (`backdrop-blur-[18px]`, `bg-[#f6f3ed]/90`). Contains desktop links, mobile hamburger drawer, and "Start a project" modal CTA trigger.

### 4. [`src/components/Hero.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/Hero.jsx)
High-impact opening section. Features `SplitText` animated headline: *"We turn business problems into working systems."* Includes responsive dual layout (grid for desktop, stacked card for mobile).

### 5. [`src/components/ProblemSection.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/ProblemSection.jsx)
Highlights operational bottlenecks (disconnected tools, slow processes, missed revenue) before introducing solutions.

### 6. [`src/components/Services.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/Services.jsx)
Displays ThreeDot core offerings across AI, Automation, Custom Software, and Cloud Infrastructure with an infinite marquee ticker.

### 7. [`src/components/WhyThreeDot.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/WhyThreeDot.jsx)
Explains the 4-step delivery framework:
1. *Diagnose & Blueprint*
2. *Prototype & Validate*
3. *Engineering & Integration*
4. *Scale & Autonomous Operations*

### 8. [`src/components/ProjectShowcase.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/ProjectShowcase.jsx)
Interactive product tabs featuring 4 showcased systems:
* **Revflow Engine**: Dynamic revenue & pricing intelligence for hotels.
* **Digital Card Platform**: NFC/QR digital business cards with live analytics.
* **WhatsApp Bot Suite**: Campaign broadcasts & autonomous enquiry handler.
* **Voice AI Assistant**: Hotel staff task dispatcher and room service voice automation.

Each tab renders a live interactive mock dashboard with interactive widgets, graphs, and metric counters.

### 9. [`src/components/About.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/About.jsx)
Agency mission statement and foundational engineering principles.

### 10. [`src/components/FinalCTA.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/FinalCTA.jsx)
Bottom call-to-action spotlight prompting visitors to initiate discussions.

### 11. [`src/components/Footer.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/Footer.jsx)
Dark theme footer (`bg-[#111315]`) with direct team WhatsApp contacts, email links, and navigation sitemap.

### 12. [`src/components/ContactModal.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/ContactModal.jsx)
Accessible modal dialog with `data-lenis-prevent` to isolate scrolling. Includes direct WhatsApp connect buttons for core team members:
* **Vatsal Vachhani** (`+91 6354283810`)
* **Vishwas Chaudhary** (`+91 9081452843`)
* **Dhruvil Patel** (`+91 7990935258`)
and an interactive lead inquiry form.

### 13. [`src/components/SplitText.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/SplitText.jsx)
Reusable kinetic typography component wrapping GSAP animations. Splits strings into character/word spans and triggers staggered entry animations on viewport entry.

---

## 🤖 AI Agent & Model Guidance (Editing & Customization)

When an AI model, LLM, or coding agent modifies this project, adhere strictly to these rules:

### 1. Style & Aesthetic Rules
* **Preserve the Color Scheme**: Never replace `#f6f3ed` (Parchment), `#111315` (Charcoal), or `#b88628` (Gold) with generic colors.
* **Glassmorphism & Borders**: Use subtle borders (`border-[#e2ddd5]`) and backdrop filters (`backdrop-blur-md` or `backdrop-blur-[18px]`).
* **Buttons**: Always use the predefined `.button-primary` and `.button-secondary` utility classes or matching tailwind rounded-full tokens.

### 2. Animation & Lenis Guidelines
* Modals or scrollable overlays **must** include the attribute `data-lenis-prevent` to prevent Lenis from capturing inner scroll events.
* For GSAP animations, always wrap refs properly and ensure cleanup inside `useEffect` or `useGSAP`.

### 3. Adding a New Showcase Project
To add a new project to the interactive showcase:
1. Open [`src/components/ProjectShowcase.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/ProjectShowcase.jsx).
2. Add a new object to the `projects` array with: `id`, `badge`, `label`, `title`, `description`, `features`, and `cta`.
3. Add a corresponding visual preview mockup inside the `renderPreview(activeProject.id)` switch block.

### 4. Updating Team Contact Info
To modify WhatsApp links or team member names, edit the `teamContacts` array in both [`src/components/ContactModal.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/ContactModal.jsx) and [`src/components/Footer.jsx`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/src/components/Footer.jsx).

---

## 💻 Manual Installation & Run Guide

### Prerequisites
* **Node.js**: `v18.0.0` or higher (Recommended: LTS v20+)
* **npm**: `v9.0.0` or higher (or `pnpm` / `yarn`)

### 1. Install Dependencies
Open a terminal in the root directory and run:
```bash
npm install
```

### 2. Start the Local Development Server
```bash
npm run dev
```
* The local dev server will start at: `http://localhost:5173/`
* Includes Hot Module Replacement (HMR) for instant preview upon saving files.

### 3. Build for Production
To create an optimized production build in the `/dist` directory:
```bash
npm run build
```

### 4. Preview the Production Build Locally
```bash
npm run preview
```

---

## 🚀 Deployment Guide

### Deploying to Vercel (Recommended)
This repository contains a [`vercel.json`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/vercel.json) file configured with client-side SPA rewrites:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

1. Push your changes to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Click **Deploy**.

---

## 🔌 MCP Integration Notes

This project supports **Model Context Protocol (MCP)** integrations for AI-assisted workflows:

* **Figma MCP Server**: Configured via [`.agents/mcp_config.json`](file:///c:/Users/vishv/OneDrive/Desktop/three_dot/.agents/mcp_config.json). Add your free Figma Personal Access Token to inspect frames and export layouts directly to code.
* **Mobbin MCP**: Connects via OAuth in the IDE MCP panel to search reference UI patterns and flow designs.

---

*© ThreeDot Software Solutions. All rights reserved.*
