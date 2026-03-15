FROM node:22-alpine AS builder

WORKDIR /app

# Build tools for native modules (e.g. bcrypt)
RUN apk add --no-cache python3 make g++

# Install pnpm globally
RUN npm install -g pnpm

# Copy package descriptors
COPY package.json pnpm-lock.yaml ./

# Install all dependencies (no frozen-lockfile so clone + build works for reviewers)
RUN pnpm install

# Ensure bcrypt native addon is built for this platform
RUN pnpm rebuild bcrypt

# Copy source code
COPY . .

# Build NestJS app
RUN pnpm run build


FROM node:22-alpine

WORKDIR /app

# Install pnpm for production run if needed, though we can use node
RUN npm install -g pnpm

COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-lock.yaml ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

# Start command
CMD ["sh", "-c", "pnpm run migration:run && node dist/main"]
