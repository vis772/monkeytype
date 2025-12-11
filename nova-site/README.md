# Nova Agency Website

A modern Next.js website for Nova Agency showcasing digital marketing and web solutions.

## Features

- **Home Page**: Hero section, stats, services overview, process timeline, client logos, testimonials, and CTA banner
- **Services Page**: Detailed service descriptions with benefits and deliverables for:
  - Social Media Management
  - Website Creation
  - Google & Meta Ads
  - AI Agents & Automations
  - Branding & Logo Design
- **Responsive Design**: Mobile-first approach with responsive grids
- **Animations**: Framer Motion animations with reduced motion support
- **SEO Optimized**: Metadata and OpenGraph tags for all pages
- **Accessible**: Semantic HTML, alt text, and ARIA support

## Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint
pnpm lint

# Type check
pnpm ts-check
```

## Structure

```
nova-site/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── services/     # Services page
│   ├── components/       # React components
│   │   ├── Hero.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── ProcessTimeline.tsx
│   │   ├── ClientLogoWall.tsx
│   │   ├── TestimonialsGrid.tsx
│   │   └── CtaBanner.tsx
│   ├── data/            # Content data
│   │   ├── home.ts
│   │   └── services.ts
│   ├── hooks/           # Custom React hooks
│   │   └── usePrefersReducedMotion.ts
│   └── types/           # TypeScript type definitions
└── public/              # Static assets
```

## Pages

- `/` - Home page with hero, stats, services, process, testimonials
- `/services` - Detailed services page with anchor links
- `/contact` - Contact page (placeholder)
- `/work` - Portfolio page (placeholder)

## Technologies

- Next.js 14 (App Router)
- React 18
- TypeScript
- CSS Modules
- Framer Motion
- ESLint
