FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# Use Tencent Mirror for speed
RUN npm config set registry https://registry.npmmirror.com
RUN npm ci

COPY . .

EXPOSE 8000

CMD ["sh", "-c", "npm run seed && npm run dev"]
