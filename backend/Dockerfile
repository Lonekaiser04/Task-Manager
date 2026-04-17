FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Development stage
FROM node:18-alpine AS development

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies including dev
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 5000

# Start development server
CMD ["npm", "run", "dev"]

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Copy built node modules
COPY --from=builder /app/node_modules ./node_modules

# Copy source code
COPY . .

# Create logs directory
RUN mkdir -p logs

# Set environment variable
ENV NODE_ENV=production

# Expose port
EXPOSE 5000

# Start production server
CMD ["node", "server.js"]