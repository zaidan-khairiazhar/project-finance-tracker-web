# syntax=docker/dockerfile:1

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# API_BASE_URL dibutuhkan saat build agar next.config.ts bisa bake ke standalone.
# Nilai default mengarah ke service nginx dalam Docker Compose network.
ARG API_BASE_URL=http://nginx/api/v1
ARG COOKIE_SECURE=false
ENV API_BASE_URL=$API_BASE_URL
ENV COOKIE_SECURE=$COOKIE_SECURE
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
