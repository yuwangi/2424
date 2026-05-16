# 展示类小程序 (Showcase Mini Program)

本项目是一个基于 Taro (前端) 和 Node.js (后端) 的全栈展示类小程序项目。旨在展示精选产品并提供用户联系功能。

## 🛠 技术栈
- **Frontend**: Taro + React + Taro UI (支持编译为微信小程序及H5)
- **Backend**: Node.js + Express + Sequelize
- **Database**: MySQL 8.0
- **Container**: Docker + Docker Compose

## 🚀 启动指南 (How to Run)
**本项目支持一键启动，无需本地安装 Node.js 或 MySQL。**

1. 确保已安装并启动 Docker Desktop。
2. 在项目根目录下执行：
   ```bash
   ./run.sh
   ```
3. 等待容器构建并启动（首次构建可能需要几分钟，backend 容器会自动执行数据库初始化）。

## 🔗 服务地址 (Services)
| 服务 | 地址 | 说明 |
| :--- | :--- | :--- |
| **前端访问** | [http://localhost:32424](http://localhost:32424) | H5 预览页面 |
| **微信小程序** | `frontend/dist/weapp` | 打开微信开发者工具导入此目录 |
| **后端 API** | [http://localhost:12424/api/health](http://localhost:12424/api/health) | 健康检查接口 |
| **数据库** | `localhost:3306` (内部) | 服务名 `db` |

## 🧪 验证步骤 (Verification)
> ⚠️ **注意**：在微信开发者工具中，请点击右上角 **详情 -> 本地设置**，勾选 **"不校验合法域名、web-view（业务域名）、TLS版本以及HTTPS证书"**，以确保图片和接口能正常加载。

1. **浏览首页**: 访问前端地址，查看“精选好物”列表，确认图片加载正常，布局整齐。
2. **查看详情**: 点击任意商品卡片，进入详情页，检查内容展示。
3. **提交留言**: 进入“联系我们”页面，尝试提交空表单（应提示错误），填写完整信息提交（应提示成功）。
4. **数据持久化**: 重启容器后，添加的数据应通过挂载的 Volume 保留（注：如果使用 `./run.sh` 会清理 volume，使用 `docker compose restart` 可验证持久化）。

## 📁 目录结构
```
├── backend/          # 后端服务
├── frontend/         # 前端服务
├── docker-compose.yml # 容器编排
├── run.sh            # 启动脚本
└── prompt.md         # 原始需求
```
