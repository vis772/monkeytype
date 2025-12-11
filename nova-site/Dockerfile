# Build stage
FROM node:22-alpine AS builder

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9.6.0 --activate

WORKDIR /app

# Copy workspace files
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages ./packages
COPY nova-site ./nova-site

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build nova-site
WORKDIR /app/nova-site
RUN pnpm run build

# Production stage
FROM node:22-alpine AS runner

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9.6.0 --activate

WORKDIR /app

# Set environment to production
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder --chown=nextjs:nodejs /app/nova-site/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/nova-site/.next/static ./nova-site/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/nova-site/public ./nova-site/public

USER nextjs

EXPOSE 3001

ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

CMD ["node", "nova-site/server.js"]
