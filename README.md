<div align="center">

  # 🕷️ Aradhya Thate — Spider-Man Interactive Portfolio

  <p align="center">
    <strong>Creative Front-End Developer • UI/UX Designer • Jr. Java Developer • AI Undergraduate</strong>
  </p>

  <p align="center">
    <a href="https://github.com/aradhyathate"><img src="https://img.shields.io/badge/GitHub-aradhyathate-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
    <a href="https://www.linkedin.com/in/aradhya-thate-5a1848302/"><img src="https://img.shields.io/badge/LinkedIn-Aradhya_Thate-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
    <a href="https://x.com/ThateAradhya"><img src="https://img.shields.io/badge/Twitter/X-@ThateAradhya-000000?style=for-the-badge&logo=x&logoColor=white" alt="Twitter"></a>
    <a href="https://www.instagram.com/aradhya_thate_"><img src="https://img.shields.io/badge/Instagram-@aradhya_thate_-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram"></a>
    <a href="mailto:thatearadhya@gmail.com"><img src="https://img.shields.io/badge/Email-thatearadhya@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 18">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
    <img src="https://img.shields.io/badge/GSAP_ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP">
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
    <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel">
  </p>

  <br />

  <p align="center">
    An immersive, comic-inspired personal portfolio engineering experience built with <strong>React 18</strong>, <strong>TypeScript</strong>, <strong>Vite</strong>, <strong>GSAP</strong>, and <strong>Tailwind CSS</strong>. Features a signature <strong>zero-latency cursor spotlight mask reveal</strong> ("Behind the Mask"), <strong>dual counter-intersecting kinetic marquees</strong> with hover deceleration, <strong>physics-based silk pendulum hanging animations</strong>, an <strong>interactive skill matrix</strong>, and direct <strong>in-browser PDF resume delivery</strong>.
  </p>

  <br />

  <p align="center">
    <a href="#-features--technical-innovations"><strong>Explore Features »</strong></a>
    ·
    <a href="#-quick-start--local-development">Run Locally</a>
    ·
    <a href="#-architecture--directory-structure">Architecture</a>
    ·
    <a href="#-deploy-to-vercel">Deploy to Vercel</a>
    ·
    <a href="#-contact--connect">Connect</a>
  </p>

</div>

---

## 📑 Table of Contents

- [🌟 Project Overview & Design Philosophy](#-project-overview--design-philosophy)
- [📐 System Architecture](#-system-architecture)
- [⚡ Features & Technical Innovations](#-features--technical-innovations)
  - [1. Dual-Layer Cursor Spotlight Mask Reveal](#1-dual-layer-cursor-spotlight-mask-reveal)
  - [2. Dual Counter-Intersecting Kinetic Marquees](#2-dual-counter-intersecting-kinetic-marquees)
  - [3. Spider-Silk Pendulum Physics](#3-spider-silk-pendulum-physics)
  - [4. Interactive Technical Skills Matrix](#4-interactive-technical-skills-matrix)
  - [5. Featured Projects Showcase](#5-featured-projects-showcase)
  - [6. In-Browser PDF Resume Serving](#6-in-browser-pdf-resume-serving)
  - [7. Interactive Contact Portal](#7-interactive-contact-portal)
- [🛠️ Technology Stack](#️-technology-stack)
- [🏛️ Architecture & Directory Structure](#️-architecture--directory-structure)
- [🚀 Quick Start & Local Development](#-quick-start--local-development)
- [☁️ Deploy to Vercel](#️-deploy-to-vercel)
- [👨‍💻 About Aradhya Thate](#-about-aradhya-thate)
- [📬 Contact & Connect](#-contact--connect)
- [📄 License & Attribution](#-license--attribution)

---

## 🌟 Project Overview & Design Philosophy

The **Spider-Man Interactive Portfolio** merges high-performance front-end engineering with modern motion design and comic-book visual storytelling. 

Drawing inspiration from the iconic superhero duality of Peter Parker and Spider-Man, the web experience is anchored around the theme of **"Behind the Mask"**:
- An interactive, hardware-accelerated spotlight mask tracks the visitor's cursor across a full-bleed Hero canvas, allowing them to peel back the Spider-Man suit to reveal the engineer underneath.
- Bold pop-art typography with hard comic drop-shadow offsets (`text-shadow: 4px 4px 0px #ef4444, 7px 7px 0px #a31515`) pays homage to Marvel comic aesthetics.
- Custom hanging silk physics, diagonal kinetic marquee ribbons, and fluid hover-triggered horizontal card fills create an engaging, memorable digital presentation.

All animations and interactions are engineered for **60+ FPS performance** using GSAP's optimized ticker and GPU compositor thread manipulations, eliminating unnecessary React re-renders.

---

## 📐 System Architecture

```mermaid
flowchart LR
  subgraph Host["Edge Hosting & Build (Vercel CDN)"]
    GH["GitHub Repository\n(main auto-deploy)"]
    VITE["Vite 5 Build Pipeline\n(dist/ · JS + Tailwind CSS)"]
    ASSETS["Static Public Assets\n(Artwork · SVG · Web Overlays)"]
    PDF["Resume PDF Asset\n(/Aradhya Thate.pdf)"]
  end

  subgraph Client["Browser Client (React 18 + TypeScript SPA)"]
    HERO["Hero & Marquee Layer\n(Dual-Layer Mask Reveal)"]
    UI["Portfolio Sections\n(Navbar · About · Skills · Projects)"]
    CONTACT["Contact Portal\n(Controlled Form + Validation)"]
  end

  subgraph Motion["Animation Engine (GSAP 3)"]
    TICKER["quickTo + gsap.ticker\n(Zero-Latency Radial Mask)"]
    SCROLL["ScrollTrigger Timelines\n(Pendulum Physics + Reveals)"]
  end

  subgraph External["External Services"]
    FONTS["Google Fonts CDN\n(Outfit · JetBrains Mono)"]
    FS["FormSubmit AJAX API\n(Table Template + Spam Check)"]
    INBOX[("Developer Inbox\nthatearadhya@gmail.com")]
    LINKS["External Project Links\n(GitHub · Live Demos)"]
  end

  GH -- "Push Triggers Build" --> VITE
  VITE -- "HTML / JS / CSS" --> UI
  ASSETS -- "PNG / SVG" --> HERO
  ASSETS -- "PNG / SVG" --> UI
  PDF -- "New Tab Viewer" --> HERO
  FONTS -- "Webfonts" --> UI
  HERO -- "Cursor Coordinates" --> TICKER
  TICKER -- "maskImage Style" --> HERO
  UI -- "Viewport Scroll" --> SCROLL
  SCROLL -- "GPU Transforms" --> UI
  UI -- "Open Repo / Demo" --> LINKS
  CONTACT -- "HTTPS POST JSON" --> FS
  FS -- "Formatted Email" --> INBOX
```

---

## ⚡ Features & Technical Innovations

### 1. Dual-Layer Cursor Spotlight Mask Reveal
* **Zero-Latency Compositing**: Two identical, perfectly aligned visual layers are stacked in 3D coordinate space (`z-10` Identity Layer and `z-20` Spider-Man Costume Mask Layer).
* **GSAP `quickTo` Physics**: Instead of standard React state management which triggers expensive re-render cascades, cursor coordinates are passed to GSAP `quickTo` tween functions (`ease: "power4.out"`, duration `0.3s`) and rendered via `gsap.ticker.add()`.
* **Dynamic Radial Gradient Masking**:
  $$\text{maskImage} = \text{radial-gradient}(\text{circle } \text{size}\text{ at } X\text{px } Y\text{px}, \text{rgba}(0,0,0,\alpha)\text{ 0\%}, \text{rgba}(0,0,0,0.85)\text{ 40\%}, \text{rgba}(0,0,0,1)\text{ 100\%})$$
* **Elastic Reveal Transitions**: Hovering on the hero canvas expands the spotlight radius from `50px` to `700px` with an elastic spring (`elastic.out(1, 0.7)`), revealing the engineer beneath the mask. Leaving snaps back smoothly with `power4.inOut`.

### 2. Dual Counter-Intersecting Kinetic Marquees
* **Layered Angled Ribbons**: Spans `110vw` across the screen at opposing angles:
  - **Top Ribbon (Web Red `#a31515`)**: Rotated at `+4°`, moving leftward (`x: "-50%"`) over 15s.
  - **Bottom Ribbon (Black `#111111`)**: Rotated at `-4°`, moving rightward (`x: "0%"`) over 20s.
* **Separators**: Alternates between vector spider symbols and custom web graphics.
* **Interactive Hover Deceleration**: Entering the marquee section smoothly slows down both ribbons to **10% speed** (`timeScale: 0.1, duration: 0.8s`), enabling visitors to read and inspect items without disruption.

### 3. Spider-Silk Pendulum Physics
* **Suspended Portrait**: The circular profile picture in the About section drops `800px` down from off-screen using `elastic.out(0.7, 0.4)` upon scroll trigger.
* **Continuous Sway**: Suspended by a 2px silk thread, the frame sways continuously (`rotation: 2.5°`, `transformOrigin: "top center"`).
* **Grayscale-to-Color Bloom**: Starts in monochromatic grayscale and blooms into full vibrant color on cursor hover with a pulsing red ambient glow.
* **Hanging & Crouching Spider-Man**: Custom high-res illustrations anchored across sections (hanging upside down in Skills & Contact, crouching in Projects) with independent sway and float timers.

### 4. Interactive Technical Skills Matrix
* **Horizontal Color Wipe**: Each skill card incorporates a hidden background layer (`bg-[#a31515] -translate-x-full`) that slides horizontally from left to right on hover.
* **Inverted Badges**: Hovering transitions card text to white and inverts the proficiency badge from white background with dark text to solid black with white text.

### 5. Featured Projects Showcase
* **Direct Repository Links**: Curated cards showcasing personal projects with descriptions, technology tags, and external link indicators.
* **Micro-Elevations**: 3D card lift (`hover:-translate-y-1`), red accent border reveal, and custom drop shadows on hover.

### 6. In-Browser PDF Resume Serving
* **Native PDF Integration**: The Hero section features a dedicated **Resume** button.
* **Direct Viewer Launch**: Pre-configured to directly launch the official `Aradhya Thate.pdf` file in a new tab using the browser's native PDF viewing engine without broken local links.

### 7. Interactive Contact Portal
* **Clean Modern Form**: Comic-inspired placeholder typography (`Peter Parker`, `peter@stark.com`).
* **Direct Email Delivery**: Form submissions are dispatched directly to `thatearadhya@gmail.com` with formatted message tables and spam protection.
* **Real-time Feedback**: Includes an animated confirmation state (`✓ Message Sent!`) with bounce physics upon submission.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Core Framework** | [React 18](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/) |
| **Build Tooling** | [Vite 5](https://vitejs.dev/) |
| **Animation & Physics** | [GSAP 3](https://gsap.com/) (Core, ScrollTrigger, `quickTo`, `ticker`) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) & Custom Comic Shadow Design Tokens |
| **Typography** | `Outfit` (Headings & Body) and `JetBrains Mono` (Badges & Code) via Google Fonts |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 🏛️ Architecture & Directory Structure

```
Spiderman Portfolio/
├── public/
│   ├── Aradhya Thate.pdf          # Official Resume PDF
│   ├── Aradhya-Thate.pdf          # URL-encoded alternative
│   ├── favicon.svg                # Spider-Man vector mask favicon
│   └── assets/                    # Graphic overlays & illustrations
│       ├── image-1-fYP2o7gg.png   # Spider-Man suit mask layer
│       ├── image-2-aradhya.png    # Aradhya hero reveal layer
│       ├── mypic-aradhya.png      # About section circular portrait
│       ├── spydy_hang-Cac1gK30.png# Upside-down hanging Spider-Man
│       ├── spydy_stand-BwBM-zCr.png# Crouching superhero Spider-Man
│       ├── spydy-DLbFrGCQ.png     # Spider emblem separator icon
│       └── web1-770H2sSx.png      # Corner & background spiderwebs
│
├── src/
│   ├── main.tsx                   # React root mount
│   ├── App.tsx                    # Top-level application layout
│   ├── index.css                  # Compiled styles, font imports & utilities
│   ├── vite-env.d.ts              # Vite TypeScript declarations
│   └── spydy/                     # Modular component architecture
│       ├── Navbar.tsx             # Fixed glassmorphic navigation bar
│       ├── Hero.tsx               # Dual-layer mask spotlight & kinetic marquees
│       ├── About.tsx              # Pendulum profile & primary tech stack
│       ├── Skills.tsx             # 2-column skills matrix with slide wipe
│       ├── Projects.tsx           # Featured project showcase
│       ├── Contact.tsx            # Interactive contact form & socials
│       └── index.ts               # Clean component exports
│
├── index.html                     # HTML5 template with font & favicon links
├── package.json                   # Dependencies and scripts
├── vite.config.ts                 # Vite bundler configuration
├── tsconfig.json                  # TypeScript compiler settings
└── .gitignore                     # Git ignore rules
```

---

## 🚀 Quick Start & Local Development

### Prerequisites
Make sure you have **Node.js** (v18 or newer) and **npm** installed on your machine.

### 1. Clone the Repository
```bash
git clone https://github.com/aradhyathate/Spiderman---Portfolio.git
cd "Spiderman---Portfolio"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173/` (or the port displayed in your terminal).

### 4. Build for Production
```bash
npm run build
```
The compiled, production-ready assets will be generated inside the `/dist` directory.

---

## ☁️ Deploy to Vercel

This project is fully optimized for **zero-configuration deployment on Vercel**:

1. Fork or push this repository to your GitHub account.
2. Visit **[vercel.com/new](https://vercel.com/new)**.
3. Import the **`Spiderman---Portfolio`** repository.
4. Vercel will automatically detect the settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `vite build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your site will be live worldwide in under 30 seconds!

---

## 👨‍💻 About Aradhya Thate

I am a **Computer Science (Artificial Intelligence)** undergraduate at **G H Raisoni College of Engineering and Management, Pune** (CGPA: **8.40**), and the **Technical Head at Club ProbCoder**.

As a passionate **Front-End Developer**, **UI/UX Designer**, and **Jr. Java Developer**, I operate at the intersection of aesthetic design and software engineering. I build fluid digital experiences—from responsive web applications using **React & JavaScript** to robust desktop **Java & Swing** systems with **MySQL** database connectivity.

---

## 📬 Contact & Connect

- 🌐 **Portfolio**: [https://github.com/aradhyathate/Spiderman---Portfolio](https://github.com/aradhyathate/Spiderman---Portfolio)
- 💼 **LinkedIn**: [linkedin.com/in/aradhya-thate-5a1848302](https://www.linkedin.com/in/aradhya-thate-5a1848302/)
- 💻 **GitHub**: [github.com/aradhyathate](https://github.com/aradhyathate)
- 🐦 **Twitter / X**: [@ThateAradhya](https://x.com/ThateAradhya)
- 📸 **Instagram**: [@aradhya_thate_](https://www.instagram.com/aradhya_thate_)
- 📧 **Email**: [thatearadhya@gmail.com](mailto:thatearadhya@gmail.com)

---

<div align="center">
  <sub>Designed & Engineered with ❤️ by <strong>Aradhya Thate</strong> • Inspired by Marvel's Spider-Man</sub>
</div>
