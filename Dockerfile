# syntax=docker/dockerfile:1

# ---- Build ----
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# VITE_* values are baked into the bundle at build time (see .env)
RUN npm run build

# ---- Serve ----
FROM nginx:1.29-alpine

# Upstreams for the routes the app calls; override at `docker run -e ...`
ENV TILE_UPSTREAM=https://path.manufont.com \
    VALHALLA_UPSTREAM=https://path.manufont.com \
    PHOTON_UPSTREAM=https://path.manufont.com

# The official image runs envsubst on /etc/nginx/templates/*.template at startup
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
