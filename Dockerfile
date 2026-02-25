# Multi-stage Dockerfile for production
#
## Stage 1: Build client and bundle server
FROM node:20.19.0 AS build
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm config set fetch-retries 5 && npm config set fetch-retry-maxtimeout 120000
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
RUN apt-get update && apt-get install -y --no-install-recommends python3 build-essential && rm -rf /var/lib/apt/lists/*

# Copy source
COPY tsconfig.json vite.config.ts vite-plugin-meta-images.ts drizzle.config.ts replit.md ./
COPY client ./client
COPY server ./server
COPY shared ./shared
COPY script ./script
COPY attached_assets ./attached_assets

# Build
RUN npm run build

## Stage 2: Runtime
FROM node:20.19.0-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5001

# Copy built assets
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
COPY --from=build /app/shared ./shared

# Install runtime deps for externals referenced by bundled server
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi
RUN apk add --no-cache postgresql postgresql-client su-exec
ENV PGDATA=/var/lib/postgresql/data
RUN mkdir -p /var/lib/postgresql/data && mkdir -p /run/postgresql

RUN mkdir -p /app/uploads

COPY scripts/docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh

EXPOSE 5001
EXPOSE 5432
ENTRYPOINT ["./docker-entrypoint.sh"]
