# OpenMe MVP 实现计划

## 🎯 MVP 目标

**核心理念**：快速验证 OpenMe Connect Protocol (OCP) 的可行性和价值

**暂不实现**：
- ❌ 端到端加密
- ❌ 零知识架构
- ❌ TEE 可信执行环境
- ❌ 复杂的密钥管理

**专注实现**：
- ✅ OCP 协议核心流程
- ✅ 数据源连接
- ✅ AI 应用集成
- ✅ 数据查询和保存
- ✅ 开关式控制
- ✅ 基础 Web 界面

## 🏗️ 系统架构（MVP）

```
┌─────────────────────────────────────────────────────────┐
│                    前端应用                              │
│  • 用户注册/登录                                         │
│  • 数据源连接管理                                        │
│  • OpenMe 开关控制                                       │
│  • 数据浏览                                              │
└──────────────────┬──────────────────────────────────────┘
                   │ REST API
                   ▼
┌─────────────────────────────────────────────────────────┐
│                  OpenMe API 服务                         │
│  • 用户认证（JWT）                                       │
│  • API Key 管理                                          │
│  • 数据查询接口                                          │
│  • 数据保存接口                                          │
│  • MCP 服务器                                            │
└──────────────────┬──────────────────────────────────────┘
                   │
        ┌──────────┴──────────┬──────────────┐
        ▼                     ▼              ▼
┌──────────────┐    ┌──────────────┐  ┌──────────────┐
│ 数据源连接器  │    │  数据存储     │  │  AI 服务     │
│              │    │              │  │              │
│ • Notion     │    │ • PostgreSQL │  │ • OpenAI     │
│ • GitHub     │    │ • MongoDB    │  │ • Claude     │
│ • Gmail      │    │ • Redis      │  │              │
└──────────────┘    └──────────────┘  └──────────────┘
```

## 📋 核心模块

### 1. 用户系统

```typescript
// 简化的用户模型
interface User {
  id: string
  email: string
  password: string  // bcrypt 哈希
  createdAt: Date
}

// API Keys
interface ApiKey {
  id: string
  userId: string
  key: string  // ocp_live_u{userId}_k{keyId}_{random}
  name: string
  createdAt: Date
  lastUsedAt: Date
}
```

### 2. 数据源连接

```typescript
// 数据源配置
interface DataSource {
  id: string
  userId: string
  type: 'notion' | 'github' | 'gmail' | 'obsidian'
  name: string
  credentials: {
    accessToken: string
    refreshToken?: string
  }
  status: 'connected' | 'disconnected' | 'error'
  lastSyncAt: Date
}

// 数据文档
interface Document {
  id: string
  userId: string
  sourceId: string
  sourceType: string
  title: string
  content: string
  metadata: {
    tags: string[]
    createdAt: Date
    updatedAt: Date
    url?: string
  }
}
```

### 3. OCP 协议接口

```typescript
// 查询接口
POST /api/v1/query
{
  "query": "我最近在研究什么？",
  "sources": ["notion", "github"],
  "limit": 10
}

Response:
{
  "results": [
    {
      "id": "doc_123",
      "source": "notion",
      "title": "OpenMe 项目设计",
      "content": "...",
      "relevance": 0.95
    }
  ]
}

// 保存接口
POST /api/v1/save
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

// 用户画像
GET /api/v1/profile
Response:
{
  "interests": ["AI", "Web Development"],
  "skills": ["JavaScript", "Python"],
  "recentTopics": ["OpenMe", "加密", "协议设计"]
}
```

## 🔨 技术栈

### 后端
```
- Node.js + Express / Fastify
- TypeScript
- PostgreSQL (用户、配置)
- MongoDB (文档存储)
- Redis (缓存)
```

### 前端
```
- React + TypeScript
- Vite
- TailwindCSS
- React Query
```

### 数据源 SDK
```
- @notionhq/client
- @octokit/rest
- googleapis
```

## 📁 项目结构

```
openme-mvp/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.ts          # 认证
│   │   │   ├── query.ts         # 查询接口
│   │   │   ├── save.ts          # 保存接口
│   │   │   └── profile.ts       # 用户画像
│   │   ├── connectors/
│   │   │   ├── notion.ts        # Notion 连接器
│   │   │   ├── github.ts        # GitHub 连接器
│   │   │   └── gmail.ts         # Gmail 连接器
│   │   ├── mcp/
│   │   │   └── server.ts        # MCP 服务器
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── DataSource.ts
│   │   │   └── Document.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── OpenMeSwitch.tsx # 开关组件
│   │   │   ├── DataSourceList.tsx
│   │   │   └── DocumentViewer.tsx
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Settings.tsx
│   │   │   └── DataSources.tsx
│   │   ├── api/
│   │   │   └── client.ts        # API 客户端
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── mcp-server/
│   ├── src/
│   │   └── index.ts             # MCP 服务器实现
│   └── package.json
└── README.md
```

## 🚀 实施步骤

### 第 1 周：基础架构

**Day 1-2: 后端基础**
```bash
# 初始化项目
mkdir openme-mvp && cd openme-mvp
mkdir backend frontend mcp-server

# 后端
cd backend
npm init -y
npm install express typescript @types/express
npm install pg mongodb redis
npm install jsonwebtoken bcrypt
npm install dotenv cors

# 创建基础 API
- 用户注册/登录
- JWT 认证
- API Key 生成
```

**Day 3-4: 数据库设计**
```sql
-- PostgreSQL Schema
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE api_keys (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  key VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW(),
  last_used_at TIMESTAMP
);

CREATE TABLE data_sources (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  type VARCHAR(50) NOT NULL,
  name VARCHAR(100),
  credentials JSONB,
  status VARCHAR(50),
  last_sync_at TIMESTAMP
);
```

**Day 5-7: 前端基础**
```bash
# 前端
cd frontend
npm create vite@latest . -- --template react-ts
npm install @tanstack/react-query axios
npm install tailwindcss

# 创建基础页面
- 登录/注册
- Dashboard
- 设置页面
```

### 第 2 周：数据源连接

**Day 8-10: Notion 连接器**
```typescript
// backend/src/connectors/notion.ts
import { Client } from '@notionhq/client'

export class NotionConnector {
  async connect(accessToken: string) {
    const notion = new Client({ auth: accessToken })
    return notion
  }
  
  async syncData(userId: string, accessToken: string) {
    const notion = await this.connect(accessToken)
    
    // 获取所有页面
    const pages = await notion.search({
      filter: { property: 'object', value: 'page' }
    })
    
    // 保存到数据库
    for (const page of pages.results) {
      await this.saveDocument(userId, page)
    }
  }
}
```

**Day 11-12: GitHub 连接器**
```typescript
// backend/src/connectors/github.ts
import { Octokit } from '@octokit/rest'

export class GitHubConnector {
  async syncRepositories(userId: string, accessToken: string) {
    const octokit = new Octokit({ auth: accessToken })
    
    // 获取仓库
    const repos = await octokit.repos.listForAuthenticatedUser()
    
    // 获取 README 和 Issues
    for (const repo of repos.data) {
      await this.syncRepo(userId, repo)
    }
  }
}
```

**Day 13-14: 前端数据源管理**
```typescript
// frontend/src/pages/DataSources.tsx
function DataSources() {
  return (
    <div>
      <h1>数据源管理</h1>
      <button onClick={connectNotion}>连接 Notion</button>
      <button onClick={connectGitHub}>连接 GitHub</button>
      
      <DataSourceList sources={dataSources} />
    </div>
  )
}
```

### 第 3 周：OCP 协议实现

**Day 15-17: 查询接口**
```typescript
// backend/src/api/query.ts
export async function query(req, res) {
  const { query, sources, limit } = req.body
  const userId = req.user.id
  
  // 简单的关键词搜索
  const results = await db.documents.find({
    userId,
    sourceType: { $in: sources },
    $text: { $search: query }
  }).limit(limit)
  
  res.json({ results })
}
```

**Day 18-19: 保存接口**
```typescript
// backend/src/api/save.ts
export async function save(req, res) {
  const { content, target } = req.body
  const userId = req.user.id
  
  // 保存到目标数据源
  const connector = getConnector(target.destination)
  const result = await connector.save(userId, content)
  
  res.json({ success: true, id: result.id })
}
```

**Day 20-21: MCP 服务器**
```typescript
// mcp-server/src/index.ts
import { Server } from '@modelcontextprotocol/sdk/server'

const server = new Server({
  name: 'openme',
  version: '1.0.0'
})

// 注册工具
server.tool('search_personal_data', async (args) => {
  const results = await api.query({
    query: args.query,
    sources: args.sources
  })
  return results
})

server.tool('save_content', async (args) => {
  const result = await api.save({
    content: args.content,
    target: args.target
  })
  return result
})
```

### 第 4 周：前端集成和测试

**Day 22-24: OpenMe 开关组件**
```typescript
// frontend/src/components/OpenMeSwitch.tsx
function OpenMeSwitch() {
  const [enabled, setEnabled] = useState(false)
  
  const toggle = async () => {
    setEnabled(!enabled)
    // 通知 AI 应用
    window.postMessage({
      type: 'openme_status',
      enabled: !enabled
    })
  }
  
  return (
    <div className="openme-switch">
      <label>
        <input type="checkbox" checked={enabled} onChange={toggle} />
        <span>OpenMe 增强</span>
      </label>
      {enabled && <span className="badge">已连接</span>}
    </div>
  )
}
```

**Day 25-26: AI 应用集成示例**
```typescript
// 示例：在 ChatGPT 中使用 OpenMe
async function enhancePrompt(userMessage: string) {
  // 检查 OpenMe 是否启用
  const openmeEnabled = await checkOpenMeStatus()
  
  if (!openmeEnabled) {
    return userMessage  // 直接返回
  }
  
  // 查询个人数据
  const context = await fetch('http://localhost:3000/api/v1/query', {
    method: 'POST',
    headers: {
      'X-OpenMe-API-Key': apiKey
    },
    body: JSON.stringify({
      query: userMessage,
      sources: ['notion', 'github'],
      limit: 5
    })
  })
  
  // 增强提示词
  return `
用户问题: ${userMessage}

个人上下文:
${context.results.map(r => r.content).join('\n')}

请基于用户的个人信息回答。
`
}
```

**Day 27-28: 测试和优化**
```bash
# 功能测试
- 用户注册登录
- 连接数据源
- 数据同步
- 查询功能
- 保存功能
- MCP 集成

# 性能优化
- 添加缓存
- 优化查询
- 前端优化
```

## 📊 MVP 功能清单

### 必须实现 ✅
- [x] 用户注册/登录
- [x] API Key 生成和管理
- [x] Notion 连接器
- [x] GitHub 连接器
- [x] 数据查询接口
- [x] 数据保存接口
- [x] 基础 MCP 服务器
- [x] OpenMe 开关组件
- [x] 数据源管理界面
- [x] 基础 Dashboard

### 可选实现 ⭕
- [ ] Gmail 连接器
- [ ] 语义搜索（向量化）
- [ ] 知识图谱
- [ ] 数据统计
- [ ] 导出功能

### 暂不实现 ❌
- [ ] 端到端加密
- [ ] 零知识架构
- [ ] TEE 集成
- [ ] 联邦学习
- [ ] 差分隐私

## 🎯 成功指标

```
MVP 成功标准：

1. 用户可以注册并连接至少 1 个数据源
2. AI 应用可以通过 API 查询用户数据
3. AI 生成的内容可以保存回用户数据源
4. MCP 服务器可以被 Claude/Cursor 等应用使用
5. 整个流程在 5 分钟内完成

性能目标：
- 查询响应时间 < 500ms
- 数据同步时间 < 5 分钟
- 支持 100 个并发用户
```

## 🚀 启动命令

```bash
# 后端
cd backend
npm install
npm run dev

# 前端
cd frontend
npm install
npm run dev

# MCP 服务器
cd mcp-server
npm install
npm start
```

## 📝 下一步（MVP 之后）

```
Phase 2: 安全增强
- 实现基础加密
- 添加 OAuth 认证
- API 速率限制

Phase 3: 功能扩展
- 更多数据源
- 语义搜索
- 知识图谱

Phase 4: 企业版
- 团队协作
- 权限管理
- 审计日志
```

---

**MVP 目标：4 周内完成核心功能，验证 OpenMe 的价值！** 🚀

© 2024 OpenMe. All rights reserved.
