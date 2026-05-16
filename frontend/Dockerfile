# Build Stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm config set registry https://registry.npmmirror.com
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build:h5

# Production Stage
FROM nginx:alpine
COPY --from=builder /app/dist/h5 /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
