# 🕷️ Aradhya Thate — Spider-Man Interactive Portfolio

An immersive, comic-themed personal portfolio engineered with **React 18**, **TypeScript**, **Vite**, **GSAP**, and **Tailwind CSS**.

Featuring a signature **dual-layer cursor spotlight mask reveal**, **counter-intersecting kinetic marquee ribbons**, **physics-based silk pendulum animations**, and an **interactive technical skills matrix**.

---

## ⚡ Key Highlights & Features

1. **Dual-Layer Mask Spotlight Reveal**
   - Stacks two high-resolution layers: the outer Spider-Man suit layer and the underlying real identity layer.
   - Smooth 60fps cursor spotlight powered by GSAP `quickTo` with dynamic radial gradient mask interpolation.
   - Elastic spring expansion (`elastic.out(1, 0.7)`) on hover, smoothly snapping back on mouse leave.

2. **Counter-Intersecting Kinetic Marquees**
   - Dual 110vw ribbons overlapping at `+4°` and `-4°` angles scrolling in opposing directions.
   - Features spider emblems and web graphics as custom separators.
   - Interactive hover deceleration: automatically slows down to 10% speed on cursor enter for effortless readability.

3. **Spider-Silk Pendulum Physics**
   - Suspended circular portrait in the About section drops `800px` on enter with elastic physics (`elastic.out(0.7, 0.4)`).
   - Continuous pendular sway (`rotation: 2.5°`) mimicking a hanging silk thread.
   - Grayscale-to-color bloom transition on hover with a pulsating red ambient glow.

4. **Interactive Technical Skills Matrix**
   - Dynamic 2-column grid with horizontal left-to-right red slide wipes on hover.
   - Inverts proficiency badges from white to black with contrasting typography.
   - Hanging upside-down Spider-Man sways on silk in the top-right corner.

5. **Direct In-Browser PDF Resume Serving**
   - Dedicated "Resume" button in the hero section that directly opens the official `Aradhya Thate.pdf` inside the browser's native PDF viewer.

---

## 🛠️ Technology Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Bundler**: Vite
- **Motion & Physics**: GSAP (GreenSock) Core, ScrollTrigger, `quickTo`, and `ticker`
- **Styling**: Tailwind CSS & Custom Comic Drop-Shadow Tokens
- **Fonts**: Outfit & JetBrains Mono (via Google Fonts)

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/aradhyathate/Spiderman-Portfolio.git

# Navigate into the project folder
cd "Spiderman Portfolio"

# Install dependencies
npm install

# Start local development server
npm run dev
```

Visit `http://localhost:5173/` in your browser.

---

## 📦 Build for Production

```bash
npm run build
```
This bundles the optimized production files into the `/dist` directory.

You can preview the production build locally:
```bash
npm run preview
```

---

## ☁️ Deploy to Vercel (One-Click)

1. Push your code to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for Spider-Man portfolio"
   git branch -M main
   git remote add origin https://github.com/aradhyathate/<your-repo-name>.git
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com/) and click **"Add New..." -> "Project"**.
3. Import your GitHub repository.
4. Framework Preset will be automatically detected as **Vite**.
5. Click **"Deploy"**. The site will be live on your custom `.vercel.app` domain in under 30 seconds!

---

## 📄 License & Attribution

Designed & Engineered by **Aradhya Thate**.  
Inspired by Marvel's Spider-Man.
