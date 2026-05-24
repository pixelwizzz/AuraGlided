# ✦ Aura & Gilded — Rare Gemstones & Bespoke Jewelry

A premium digital boutique landing page for discerning collectors, built with React, TypeScript, and Vite. The site showcases rare gemstones, high-jewelry, and bespoke diamond pieces with a "Modern Opulence" aesthetic.

## ✨ Features

| Section | Description |
|---|---|
| **Hero** | Full-screen hero with animated gold sparkles, gradient typography, and trust-building stats |
| **Services** | Four service cards (Virtual Showroom, Private Concierge, Bespoke Design, Certificate Vault) with gradient-accented hover effects |
| **Showroom** | Curated gemstone gallery with 6 pieces, each rendered with signature color gradients and a hover shine animation |
| **Bespoke Design** | Three-step process flow (Select Stone → Choose Setting → Review & Refine) with numbered steps and connectors |
| **Concierge** | Dual-panel booking section with feature highlights and a contact form (name, email, consultation type, message) |
| **Certificate Vault** | Call-to-action card with animated gold-emerald border, feature checklist, and vault access CTA |
| **Footer** | Full footer with brand, service links, contact details, social links, and legal links |

## 🎨 Design System — "Modern Opulence"

- **Palette:** Deep emerald (`#0a3d2f`), charcoal (`#1a1a1a`), and metallic gold (`#c9a84c`)
- **Typography:** Cormorant Garamond (display headings), Playfair Display (section titles), Inter (body text)
- **Animations:** Gold sparkles, shimmer, reveal, pulse glow, floating elements, hover transitions
- **Glass-morphism navbar** with backdrop blur, fixed positioning, and smooth scroll links

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript 6](https://www.typescriptlang.org/) | Type safety |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [React Icons](https://react-icons.github.io/react-icons/) | Icon library (unused after rebrand, retained for future use) |

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** (or pnpm / yarn / bun)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd aura-and-gilded

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── BespokeDesign.tsx    # 3-step bespoke design workflow
│   ├── CertificateVault.tsx # Vault card with feature checklist
│   ├── Concierge.tsx        # Booking form + concierge features
│   ├── Footer.tsx           # Site footer with links & contact
│   ├── Hero.tsx             # Hero section with sparkles & stats
│   ├── ServiceCard.tsx      # Reusable service card component
│   └── Showroom.tsx         # Gemstone gallery grid
├── App.tsx                  # Main page layout & navbar
├── App.css                  # All component styles
├── index.css                # Design tokens, reset, animations, utilities
├── types.ts                 # Shared TypeScript types
└── main.tsx                 # Entry point
```

## 🎯 Usage

The landing page is fully self-contained and requires no backend. All links use smooth-scroll anchor navigation (`#showroom`, `#bespoke`, `#concierge`, `#vault`). The concierge form demonstrates the UI pattern (preventDefault on submit) — wire it to your preferred form backend as needed.

## 📄 License

MIT
