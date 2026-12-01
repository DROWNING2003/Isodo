FROM mirror.gcr.io/library/node:24-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530

WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0

COPY .next/standalone/ ./
COPY .next/static/ ./.next/static/
COPY public/ ./public/

USER node
CMD ["node", "server.js"]
