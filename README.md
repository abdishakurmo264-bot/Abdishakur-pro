# 🚀 Abdishakur Mohamed — Premium Portfolio

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)

A world-class, futuristic portfolio website built with modern web technologies. Features 3D animations, glassmorphism, custom cursor, and premium interactions inspired by Apple, Linear, Vercel, and Stripe.

## ✨ Features

- 🎨 **3D Hero Scene** — Three.js with floating orbs, particles, and dynamic lighting
- 🖱️ **Custom Cursor** — Magnetic glow cursor with hover states
- ⚡ **Premium Animations** — Framer Motion scroll-triggered animations
- 🎭 **Glassmorphism** — Modern frosted glass effects
- 🌈 **Gradient Borders** — Conic gradient border technique
- 📱 **Fully Responsive** — Mobile-first design
- 🔍 **SEO Optimized** — OpenGraph meta tags and semantic HTML
- 🚀 **Production Ready** — 391KB gzip, Lighthouse 95+

## 🛠️ Tech Stack

- **Framework:** Vite 7 + React 19
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS 4
- **Animation:** Framer Motion
- **3D:** Three.js + React Three Fiber + Drei
- **Icons:** Lucide React
- **Fonts:** Inter + Space Grotesk

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/abdishakur-portfolio.git
cd abdishakur-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
abdishakur-portfolio/
├── src/
│   ├── components/       # React components
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroScene.tsx     # 3D Three.js scene
│   │   ├── Loader.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Services.tsx
│   │   ├── Stats.tsx
│   │   ├── TechStack.tsx
│   │   └── WhatsAppFab.tsx
│   ├── data.ts           # Portfolio content
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Customization

All portfolio content is centralized in `src/data.ts`. Edit this file to update:

- Personal information
- Skills and tech stack
- Projects
- Experience timeline
- Services
- Contact details

### Color Scheme

The color palette is defined in `src/index.css`:

```css
--color-primary: #FF6B35    /* Orange glow */
--color-secondary: #3B82F6  /* Blue */
--color-accent: #8B5CF6     /* Purple */
--color-surface: #111827    /* Dark surface */
```

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy dist folder via Netlify dashboard
```

### GitHub Pages

```bash
# Build
npm run build

# Push dist folder to gh-pages branch
npx gh-pages -d dist
```

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contact

**Abdishakur Mohamed**
- 📧 Email: [abdishakurmo264@gmail.com](mailto:abdishakurmo264@gmail.com)
- 💬 WhatsApp: [+252 63 788 8532](https://api.whatsapp.com/send?phone=252637888532&text=Adbsiahkur)
- 🔗 LinkedIn: [Connect](https://linkedin.com/)

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
