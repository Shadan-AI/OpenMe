# OpenMe MVP

AI 时代的个人信息底座 - 最小可行产品版本

## 项目结构

```
openme-mvp/
├── backend/          # Node.js + Express 后端 API
├── frontend/         # React + TypeScript 前端界面
└── mcp-server/       # Model Context Protocol 服务器
```

## 快速开始

### 1. 启动后端

```bash
cd backend

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 填入数据库配置

# 初始化数据库
psql -U postgres -f schema.sql
mongosh < init-mongo.js

# 启动服务器
npm run dev
```

后端将运行在 `http://localhost:3000`

### 2. 启动前端

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端将运行在 `http://localhost:5173`

### 3. 配置 MCP Server

```bash
cd mcp-server

# 安装依赖
npm install

# 构建
npm run build

# 配置到 Claude/Cursor/Kiro
# 参考 mcp-server/README.md
```

## 功能特性

### ✅ 已实现

#### 后端 API
- ✅ 用户认证（注册/登录/JWT）
- ✅ API Key 生成和验证
- ✅ 数据源管理（连接/同步/删除）
- ✅ 全文搜索（MongoDB）
- ✅ 用户画像生成
- ✅ Token 自动刷新机制

#### 支持的数据源
- ✅ Notion
- ✅ GitHub
- ✅ Email (Gmail/Outlook/QQ/163)
- ✅ 飞书
- ✅ 钉钉
- ✅ 企业微信
- ✅ 百度网盘

#### 前端界面
- ✅ 登录/注册
- ✅ 数据搜索
- ✅ 数据源管理
- ✅ API Key 生成
- ✅ 响应式设计

#### MCP 集成
- ✅ search_personal_data - 搜索个人数据
- ✅ save_content - 保存内容
- ✅ get_user_profile - 获取用户画像
- ✅ list_data_sources - 列出数据源

### 🚧 未实现（后续版本）

- ⏳ 数据加密
- ⏳ 语义搜索（向量数据库）
- ⏳ 知识图谱
- ⏳ 更多数据源（语雀、Confluence 等）
- ⏳ 文件上传
- ⏳ 协作功能

## 技术栈

### 后端
- Node.js + Express + TypeScript
- PostgreSQL（用户、数据源）
- MongoDB（文档存储、全文搜索）
- Redis（缓存）

### 前端
- React 18 + TypeScript
- Vite
- React Router
- TanStack Query
- Axios

### MCP Server
- @modelcontextprotocol/sdk
- Node.js + TypeScript

## API 文档

### 认证
```bash
# 注册
POST /api/v1/auth/register
{
  "email": "user@example.com",
  "password": "password123"
}

# 登录
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

# 生成 API Key
POST /api/v1/auth/api-keys
Headers: Authorization: Bearer {jwt_token}
{
  "name": "My API Key"
}
```

### 数据源
```bash
# 列出数据源
GET /api/v1/data-sources
Headers: Authorization: Bearer {jwt_token}

# 连接数据源
POST /api/v1/data-sources
Headers: Authorization: Bearer {jwt_token}
{
  "type": "notion",
  "name": "My Notion",
  "accessToken": "notion_token"
}

# 同步数据源
POST /api/v1/data-sources/:id/sync
Headers: Authorization: Bearer {jwt_token}

# 刷新 Token
POST /api/v1/data-sources/:id/refresh-token
Headers: Authorization: Bearer {jwt_token}
```

### 查询
```bash
# 搜索数据
POST /api/v1/query
Headers: x-api-key: {api_key}
{
  "query": "AI",
  "source_types": ["notion", "github"],
  "limit": 10
}
```

## 部署

### 后端部署

```bash
# 使用 PM2
pm2 start npm --name "openme-api" -- start

# 使用 Docker
docker build -t openme-backend ./backend
docker run -p 3000:3000 openme-backend
```

### 前端部署

```bash
cd frontend
npm run build

# 部署 dist 目录到静态服务器
# Nginx / Vercel / Netlify
```

## 环境变量

### 后端 (.env)
```
PORT=3000
JWT_SECRET=your_jwt_secret
DATABASE_URL=postgresql://user:pass@localhost:5432/openme
MONGODB_URI=mongodb://localhost:27017/openme
REDIS_URL=redis://localhost:6379
```

### MCP Server
```
OPENME_API_KEY=ocp_live_xxx
OPENME_API_URL=http://localhost:3000/api/v1
```

## 开发指南

### 添加新数据源

1. 创建连接器 `backend/src/connectors/your-source.ts`
2. 实现 `syncData()` 和 `save()` 方法
3. 注册到 `backend/src/connectors/index.ts`
4. 更新类型定义 `backend/src/types/index.ts`
5. 添加 MongoDB 索引

### 添加新 API 端点

1. 创建路由 `backend/src/routes/your-route.ts`
2. 注册到 `backend/src/index.ts`
3. 更新前端 API 客户端 `frontend/src/api.ts`

### 添加新 MCP 工具

1. 在 `mcp-server/src/index.ts` 添加工具定义
2. 实现工具处理逻辑
3. 更新 README 文档

## 测试

```bash
# 后端测试
cd backend
npm test

# 前端测试
cd frontend
npm test

# E2E 测试
npm run test:e2e
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT

## 联系方式

- 官网: https://openme.ai
- GitHub: https://github.com/openme-ai
- Email: contact@openme.ai
