# ─────────────────────────────────────────────────────────────
# Stage 1 — deps: install production dependencies only
# ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

# Install OS deps needed by some native npm packages
RUN apk add --no-cache libc6-compat

COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# ─────────────────────────────────────────────────────────────
# Stage 2 — runner: lean production image
# ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

# Run as non-root for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy only production node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy application source
COPY . .

# Drop to non-root user
USER appuser

# Backend listens on 8080
EXPOSE 8080

ENV NODE_ENV=production \
    PORT=8080

# Tini handles PID 1 / signal forwarding on Alpine
ENTRYPOINT ["node", "app.js"]
