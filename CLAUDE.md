# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Landing page for **Ponpes Al-Madina Prabumulih** - an Islamic boarding school in South Sumatra, Indonesia. Single-page website for information display and student registration conversion via WhatsApp.

**Key Contact Info:**
- WhatsApp: +62 821-7446-4100
- Instagram: @ponpesalmadinaprabumulih
- Location: Jl. Laa Tahzan, Gn. Ibul, Prabumulih Timur, Sumsel 31146
- Maps: https://maps.app.goo.gl/4DsJkMnxUPi7x7ct9

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS v3
- **Language:** TypeScript
- **Icons:** Lucide React
- **Fonts:** Poppins (headings) + Open Sans (body) via Google Fonts

## Architecture

```
src/
├── app/
│   ├── layout.tsx    # Root layout with SEO metadata
│   ├── page.tsx      # Main page composing all sections
│   └── globals.css   # Tailwind directives + custom animations
└── components/
    ├── Navbar.tsx        # Sticky nav with mobile hamburger menu
    ├── Hero.tsx          # Hero section with CTAs and stats
    ├── Tentang.tsx       # About section (Visi, Misi, Sejarah)
    ├── Program.tsx       # 4 program cards with CTA banner
    ├── Fasilitas.tsx     # Image gallery with lightbox modal
    ├── Testimoni.tsx     # Testimonial carousel (desktop) / grid (mobile)
    ├── Kontak.tsx        # Contact info, Maps embed, registration form
    ├── Footer.tsx        # Footer with links and social icons
    └── WhatsAppButton.tsx # Floating WA button with pulse animation
```

## Design System

Custom colors defined in `tailwind.config.ts`:

| Color | Usage | Value |
|-------|-------|-------|
| `primary` | Main brand color (green) | `#16a34a` |
| `primary-dark` | Hover states | `#059669` |
| `secondary` | Accent/supporting | `#0f766e` |
| `accent` | Highlights/CTAs | `#fbbf24` |
| `dark` | Text dark | `#1f2937` |
| `light` | Background | `#f9fafb` |

Font classes: `font-poppins` (headings), `font-opensans` (body)

## Key Patterns

**Smooth Scroll Navigation:**
```tsx
onClick={(e) => {
  e.preventDefault()
  document.querySelector('#section-id')?.scrollIntoView({ behavior: 'smooth' })
}}
```

**WhatsApp Integration:**
All CTAs and forms redirect to WhatsApp with pre-filled message:
```tsx
href={`https://wa.me/6282174464100?text=${encodeURIComponent(message)}`}
```

**Lightbox Pattern (Fasilitas):**
Uses useState to track selected image, renders full-screen modal with navigation.

## Content Placeholders

All images and some text content use placeholder data marked with `[TODO]` comments. These need to be replaced with actual content from the ponpes:
- Photos (pengasuh, fasilitas, testimoni)
- Specific numbers (stats, years)
- Exact names and descriptions

## Deployment

Ready for Vercel/Netlify deployment. Build output is static-optimized Next.js.

## Documentation

- `PRD.md` - Full product requirements document
- `prompt.md` - Build instructions and specifications
- `PROGRESS.md` - Task tracking checklist
