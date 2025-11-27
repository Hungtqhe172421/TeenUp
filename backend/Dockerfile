# Stage 1: Build frontend
FROM node:20-alpine AS frontend-build

WORKDIR /frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Setup backend with frontend static files
FROM node:20-alpine

WORKDIR /app

# Copy backend
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ ./

# Copy frontend build
COPY --from=frontend-build /frontend/dist ./frontend/dist

ENV NODE_ENV=production
EXPOSE 5000

CMD ["npm", "start"]
