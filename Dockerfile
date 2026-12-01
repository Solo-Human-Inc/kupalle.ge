# ---- build ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- runtime: non-root nginx on :8080 ----
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/40-runtime-config.sh /docker-entrypoint.d/40-runtime-config.sh
COPY --from=build --chown=101:101 /app/dist /usr/share/nginx/html

ENV TARGET_DATE="2027-06-23T00:00:00+04:00" \
    INSTAGRAM_URL="https://instagram.com/kupalle.ge/" \
    TELEGRAM_URL="https://t.me/kupalle_fest"

EXPOSE 8080
