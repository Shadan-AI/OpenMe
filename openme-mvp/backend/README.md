# OpenMe Backend API

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，填入实际配置
```

### 3. 初始化数据库

```bash
# PostgreSQL
psql -U postgres -d openme -f schema.sql

# MongoDB
mongosh < init-mongo.js
```

### 4. 启动服务

```bash
npm run dev
```

服务将在 http://localhost:3000 启动

## API 文档

### 认证

#### 注册
```
POST /api/v1/auth/register
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### 登录
```
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### 数据源管理

#### 支持的数据源类型
- **notion**: Notion 页面和数据库
- **github**: GitHub 仓库
- **email/gmail/outlook**: 邮箱（IMAP 协议）
- **feishu**: 飞书文档
- **dingtalk**: 钉钉文档
- **wecom**: 企业微信文档
- **baidupan**: 百度网盘文件

#### 获取数据源列表
```
GET /api/v1/data-sources
Headers: Authorization: Bearer {token}
```

#### 连接数据源

**Notion/GitHub:**
```
POST /api/v1/data-sources
Headers: Authorization: Bearer {token}
{
  "type": "notion",
  "name": "My Notion",
  "accessToken": "notion_access_token"
}
```

**Email (IMAP):**
```
POST /api/v1/data-sources
Headers: Authorization: Bearer {token}
{
  "type": "gmail",
  "name": "My Gmail",
  "emailConfig": {
    "host": "imap.gmail.com",
    "port": 993,
    "user": "your@gmail.com",
    "password": "app_specific_password",
    "tls": true
  }
}
```

#### 获取邮件配置预设
```
GET /api/v1/email-config/presets
```

#### 测试邮件连接
```
POST /api/v1/email-config/test
{
  "host": "imap.gmail.com",
  "port": 993,
  "user": "your@gmail.com",
  "password": "app_specific_password",
  "tls": true
}
```

#### 同步数据源
```
POST /api/v1/data-sources/:id/sync
Headers: Authorization: Bearer {token}
```

#### 手动刷新 Token
```
POST /api/v1/data-sources/:id/refresh-token
Headers: Authorization: Bearer {token}
```

#### 删除数据源
```
DELETE /api/v1/data-sources/:id
Headers: Authorization: Bearer {token}
```

### 查询数据

```
POST /api/v1/query
Headers: X-OpenMe-API-Key: {api_key}
{
  "query": "我最近在研究什么？",
  "sources": ["notion", "github"],
  "limit": 10
}
```

### 保存内容

```
POST /api/v1/save
Headers: X-OpenMe-API-Key: {api_key}
{
  "content": {
    "type": "text",
    "data": "AI 生成的内容",
    "metadata": {
      "title": "AI 对话记录",
      "tags": ["ai", "conversation"]
    }
  },
  "target": {
    "destination": "notion",
    "folder": "AI Generated"
  }
}
```

### 用户画像

```
GET /api/v1/profile
Headers: X-OpenMe-API-Key: {api_key}
```

## 项目结构

```
backend/
├── src/
│   ├── index.ts              # 主入口
│   ├── db/                   # 数据库连接
│   ├── routes/               # API 路由
│   ├── middleware/           # 中间件
│   ├── connectors/           # 数据源连接器
│   └── types/                # 类型定义
├── schema.sql                # PostgreSQL schema
├── init-mongo.js             # MongoDB 初始化
└── package.json
```

## 开发

```bash
# 开发模式（热重载）
npm run dev

# 构建
npm run build

# 生产模式
npm start
```
