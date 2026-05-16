#!/usr/bin/env bash
set -e

echo "📦 使用 Docker 构建微信小程序 (Building WeChat Mini Program via Docker)..."
docker run --rm -v "$(pwd)/frontend:/app" -w /app node:20-alpine sh -c "npm config set registry https://registry.npmmirror.com && npm install --legacy-peer-deps && npm run build:weapp"

echo "🧹 停掉旧容器并重启"
docker compose down && docker compose up --build -d

echo "✅ 服务已启动！"
echo "🌐 H5 预览: http://localhost:32424"
echo "📱 微信小程序: 请打开微信开发者工具，导入目录：$(pwd)/frontend/dist/weapp"
echo "🔌 后端 API: http://localhost:12424"
