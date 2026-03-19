# ── Stage 1: Build React frontend ────────────────────────────
FROM node:20-alpine AS frontend-builder

WORKDIR /app/waseem-portfolio

# Install frontend deps
COPY waseem-portfolio/package*.json ./
RUN npm install

# Copy frontend source and build
COPY waseem-portfolio/ ./
RUN npm run build

# ── Stage 2: Production server ────────────────────────────────
FROM node:20-alpine AS production

WORKDIR /app

# Install root deps (express)
COPY package*.json ./
RUN npm install --omit=dev

# Install backend deps
COPY backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

# Copy backend source
COPY backend/ ./backend/

# Copy root server entry
COPY server.js ./

# Copy built frontend from Stage 1
COPY --from=frontend-builder /app/waseem-portfolio/dist ./waseem-portfolio/dist

# Back4App uses PORT env var — default 3000
ENV PORT=3000
ENV NODE_ENV=production

EXPOSE 3000

# Start unified server
CMD ["node", "server.js"]
