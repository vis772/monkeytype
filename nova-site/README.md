# Monkeytype Nova Site

Modern Next.js 14 marketing website for Monkeytype Nova, built with the App Router, TypeScript, and Tailwind CSS.

## Features

- **Next.js 14 App Router**: Modern React framework with server components
- **TypeScript**: Full type safety across the application
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **SEO Optimized**: Complete metadata, OpenGraph, Twitter cards, JSON-LD, robots.txt, and sitemap
- **Responsive Design**: Mobile-first approach with responsive components
- **Performance**: Optimized fonts with next/font, image optimization, and smooth animations
- **Docker Support**: Production-ready Dockerfile for containerized deployment

## Design System

### Colors
- **Primary Blue**: `#6495ED` - Main brand color
- **Light Blue**: `#ADD8E6` - Accent and secondary elements
- **Dark**: `#1A1A1A` - Text and dark elements
- **White**: `#FFFFFF` - Background and light elements

### Typography
- **Headings**: Space Grotesk (Google Fonts)
- **Body Text**: Inter (Google Fonts)

### Spacing Scale
Standard Tailwind scale plus custom values (18, 88, 128)

## Getting Started

### Prerequisites
- Node.js 22.21.0 or 24.11.0
- pnpm 9.6.0

### Development

Install dependencies from the root of the monorepo:

```bash
pnpm install
```

Run the development server:

```bash
# From root
pnpm dev-nova

# Or directly in nova-site
cd nova-site
pnpm dev
```

The site will be available at [http://localhost:3001](http://localhost:3001)

### Building

Build the production bundle:

```bash
# From root
pnpm build-nova

# Or directly in nova-site
cd nova-site
pnpm build
```

### Running Production Build

```bash
pnpm start
```

### Linting and Type Checking

```bash
# Lint
pnpm lint

# Type check
pnpm ts:check
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
SITE_URL=https://monkeytype-nova.com
RESEND_API_KEY=your_resend_api_key_here
CONTACT_RECIPIENT=hello@monkeytype-nova.com
CALENDLY_URL=https://calendly.com/your-team/demo
```

## Components

### Layout Components
- **Container**: Responsive container with max-width
- **Section**: Vertical spacing wrapper for page sections

### UI Components
- **Button**: Primary, secondary, and outline variants with multiple sizes
- **Badge**: Label component with color variants
- **IconCta**: Call-to-action link with icon and hover animation
- **StickyHeader**: Fixed navigation with scroll effects
- **Footer**: Site footer with links and social media
- **PageTransition**: Fade-in animation wrapper

## Docker Deployment

Build the Docker image:

```bash
docker build -t monkeytype-nova-site -f nova-site/Dockerfile .
```

Run the container:

```bash
docker run -p 3001:3001 \
  -e SITE_URL=https://monkeytype-nova.com \
  monkeytype-nova-site
```

## Project Structure

```
nova-site/
├── public/              # Static assets
│   ├── logo.png        # Site logo
│   └── og-image.png    # OpenGraph image
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── layout.tsx  # Root layout with fonts and SEO
│   │   ├── page.tsx    # Home page
│   │   ├── globals.css # Global styles and Tailwind
│   │   ├── robots.ts   # robots.txt generation
│   │   └── sitemap.ts  # Sitemap generation
│   └── components/     # Reusable components
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Container.tsx
│       ├── Footer.tsx
│       ├── IconCta.tsx
│       ├── PageTransition.tsx
│       ├── Section.tsx
│       └── StickyHeader.tsx
├── .env.example        # Environment variables template
├── .eslintrc.cjs       # ESLint configuration
├── Dockerfile          # Production Docker image
├── next.config.mjs     # Next.js configuration
├── package.json        # Dependencies and scripts
├── postcss.config.cjs  # PostCSS configuration
├── tailwind.config.ts  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Scripts

- `pnpm dev` - Start development server on port 3001
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm ts:check` - Run TypeScript type checking

## Contributing

This is part of the Monkeytype monorepo. Please follow the established conventions:
- Use TypeScript for all new files
- Follow the existing component patterns
- Ensure all components are responsive
- Add proper TypeScript types
- Test in multiple browsers

## License

GPL-3.0
