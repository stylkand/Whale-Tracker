# Stage 1: Build stage
FROM node:22-alpine AS builder

WORKDIR /build

COPY package*.json ./

RUN npm ci

COPY . .

ARG VITE_ETHERSCAN_API_KEY
ENV VITE_ETHERSCAN_API_KEY=${VITE_ETHERSCAN_API_KEY}

RUN npm run build

# Stage 2: Runtime stage
FROM node:22-alpine

WORKDIR /app

RUN npm install -g serve

COPY --from=builder /build/dist ./dist

EXPOSE 3000

ENV NODE_ENV=production

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

CMD ["serve", "-s", "dist", "-l", "3000"]
