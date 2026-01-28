# OpenMe Connect Protocol (OCP) v1.0
## AI时代的个人数据连接协议

---

## 📖 协议概述

OpenMe Connect Protocol (OCP) 是一个开放、安全、易用的协议标准，让任何 AI 应用都能像"联网搜索"一样简单地接入用户的个人数据，实现真正的个性化 AI 体验。

### 核心理念

```
┌─────────────┐         OCP 协议          ┌──────────────┐
│             │  ◄──────────────────────► │              │
│  AI 应用    │   简单、安全、实时         │   OpenMe     │
│             │                           │  个人数据库   │
└─────────────┘                           └──────────────┘
      ▲                                          ▲
      │                                          │
      │ 一键开关                                  │ 用户授权
      │                                          │
   ┌──┴──────────────────────────────────────────┴──┐
   │              用户完全控制                        │
   └─────────────────────────────────────────────────┘
```

### 设计原则

1. **简单如开关** - 像"联网搜索"一样，一键开启/关闭
2. **用户主权** - 用户完全控制数据访问权限
3. **实时双向** - 支持数据查询和内容回传
4. **安全第一** - 端到端加密，零知识架构
5. **开放标准** - 任何厂商都能轻松接入

---

## 🔌 协议架构

### 1. 连接模式

#### 模式 A：OAuth 授权模式（推荐）
```
用户在 AI 应用中点击 "Connect to OpenMe"
    ↓
跳转到 OpenMe 授权页面
    ↓
用户选择授权范围（读取/写入/数据源）
    ↓
授权成功，返回 Access Token
    ↓
AI 应用使用 Token 访问 OpenMe API
```

#### 模式 B：API Key 模式（开发者）
```
开发者在 OpenMe 控制台生成 API Key
    ↓
在 AI 应用配置中填入 API Key
    ↓
用户在应用内开启 "OpenMe 增强" 开关
    ↓
应用使用 API Key + User ID 访问数据
```

#### 模式 C：MCP 集成模式（本地应用）
```
用户配置 MCP 服务器
    ↓
AI 应用自动发现 OpenMe MCP 服务
    ↓
用户在对话中授权数据访问
    ↓
实时调用 OpenMe 工具获取数据
```

---

## 📡 协议规范

### 2.1 基础连接

#### 端点 (Endpoint)
```
生产环境: https://api.openme.ai/v1
测试环境: https://api-dev.openme.ai/v1
```

#### 认证方式
```http
# OAuth Token（推荐用于第三方应用）
Authorization: Bearer {access_token}

# API Key（推荐用于开发者和企业）
X-OpenMe-API-Key: {api_key}

# API Key 格式说明
# ocp_live_u{user_id}_k{key_id}_{random_string}
# 示例: ocp_live_u12345_k67890_aBcDeFgHiJkLmNoPqRsTuVwXyZ
# 
# 优势：
# - API Key 自包含用户信息，无需额外传递 User ID
# - 服务端自动解析用户身份
# - 更安全：Key 泄露不会暴露用户 ID
# - 更简洁：只需一个 Header
```

#### API Key 生成规则
```
格式: ocp_{env}_{user_encoded}_{key_id}_{signature}

组成部分:
- ocp: 协议前缀
- env: live(生产) / test(测试)
- user_encoded: 加密的用户标识
- key_id: 密钥 ID
- signature: 签名校验

示例:
ocp_live_u7x9k2m_k12345_a1b2c3d4e5f6g7h8i9j0
     ↑     ↑      ↑           ↑
   环境  用户ID  密钥ID      签名

解析流程:
1. 验证前缀 "ocp_"
2. 检查环境 (live/test)
3. 解密用户标识
4. 验证签名
5. 返回用户信息
```

#### 服务端解析示例
```javascript
// Node.js 服务端解析 API Key
function parseApiKey(apiKey) {
  const parts = apiKey.split('_')
  
  if (parts[0] !== 'ocp') {
    throw new Error('Invalid API Key format')
  }
  
  const env = parts[1]  // live or test
  const userEncoded = parts[2]  // 加密的用户 ID
  const keyId = parts[3]  // 密钥 ID
  const signature = parts[4]  // 签名
  
  // 验证签名
  const expectedSignature = generateSignature(userEncoded, keyId)
  if (signature !== expectedSignature) {
    throw new Error('Invalid signature')
  }
  
  // 解密用户 ID
  const userId = decrypt(userEncoded)
  
  return {
    userId,
    keyId,
    env
  }
}

// 使用示例
app.use((req, res, next) => {
  const apiKey = req.headers['x-openme-api-key']
  
  if (apiKey) {
    try {
      const { userId, keyId } = parseApiKey(apiKey)
      req.openme = { userId, keyId }
      next()
    } catch (error) {
      res.status(401).json({ error: 'Invalid API Key' })
    }
  } else {
    next()
  }
})
```

### 2.2 核心 API

#### 🔍 查询个人数据
```http
POST /query
Content-Type: application/json

{
  "query": "我最近在研究什么技术？",
  "sources": ["notion", "github", "email"],
  "timeRange": "30d",
  "maxResults": 10,
  "includeContext": true
}

Response:
{
  "results": [
    {
      "id": "doc_123",
      "source": "notion",
      "title": "React 19 新特性研究",
      "content": "...",
      "metadata": {
        "created": "2024-01-15T10:30:00Z",
        "tags": ["react", "frontend"]
      },
      "relevance": 0.95
    }
  ],
  "context": {
    "summary": "用户最近主要研究 React 19 和 AI 集成技术",
    "topics": ["React", "AI", "Frontend"],
    "totalMatches": 25
  }
}
```

#### 📊 获取用户画像
```http
GET /profile
Content-Type: application/json

{
  "fields": ["interests", "skills", "projects", "preferences"]
}

Response:
{
  "interests": ["AI", "Web Development", "Open Source"],
  "skills": {
    "programming": ["JavaScript", "Python", "TypeScript"],
    "frameworks": ["React", "Node.js", "FastAPI"]
  },
  "projects": [
    {
      "name": "OpenMe",
      "description": "AI时代的个人信息底座",
      "status": "active"
    }
  ],
  "preferences": {
    "language": "zh-CN",
    "timezone": "Asia/Shanghai",
    "workStyle": "remote"
  }
}
```

#### 💾 保存 AI 生成内容
```http
POST /save
Content-Type: application/json

{
  "content": {
    "type": "text|image|file|code|audio|video",
    "data": "...",
    "metadata": {
      "title": "AI 生成的项目计划",
      "tags": ["ai-generated", "project"],
      "source": "ChatGPT"
    }
  },
  "target": {
    "destination": "notion",  // 目标数据源
    "folder": "AI Generated",
    "autoClassify": true
  }
}

Response:
{
  "id": "saved_456",
  "url": "https://notion.so/...",
  "status": "success",
  "savedAt": "2024-01-26T12:00:00Z"
}
```

#### 📤 上传文件
```http
POST /upload
Content-Type: multipart/form-data

file: [binary data]
metadata: {
  "title": "AI生成的设计图",
  "type": "image/png",
  "tags": ["design", "ai-generated"],
  "destination": "notion"
}

Response:
{
  "fileId": "file_789",
  "url": "https://openme.ai/files/file_789",
  "publicUrl": "https://cdn.openme.ai/...",
  "savedTo": "notion://page/123"
}
```

#### 📥 下载文件
```http
GET /files/{fileId}
Authorization: Bearer {token}

Response:
Binary file data with appropriate Content-Type header
```

#### 🔄 实时同步状态
```http
GET /sync/status
Response:
{
  "sources": [
    {
      "name": "notion",
      "status": "synced",
      "lastSync": "2024-01-26T11:55:00Z",
      "itemCount": 1250
    },
    {
      "name": "github",
      "status": "syncing",
      "progress": 0.75
    }
  ]
}
```

---

## 🎛️ 用户控制面板

### 3.1 开关设计

```javascript
// AI 应用端实现示例
class OpenMeSwitch {
  constructor(config) {
    this.apiKey = config.apiKey
    this.enabled = false
    this.permissions = []
  }

  // 开启 OpenMe 增强
  async enable() {
    // 1. 检查授权
    const auth = await this.checkAuthorization()
    if (!auth.granted) {
      // 跳转授权页面
      window.location.href = `https://openme.ai/authorize?app=${this.appId}`
      return
    }

    // 2. 建立连接
    this.connection = await this.connect()
    this.enabled = true

    // 3. 显示状态
    this.showStatus('✅ OpenMe 已连接 - AI 现在可以访问您的个人数据')
  }

  // 关闭 OpenMe 增强
  async disable() {
    await this.disconnect()
    this.enabled = false
    this.showStatus('⭕ OpenMe 已断开 - AI 将使用通用知识回答')
  }

  // 查询数据（自动判断开关状态）
  async query(prompt) {
    if (!this.enabled) {
      return null  // 返回 null，AI 使用通用模式
    }

    return await fetch('https://api.openme.ai/v1/query', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query: prompt })
    })
  }
}
```

### 3.2 UI 组件示例

```html
<!-- 简单的开关 UI -->
<div class="openme-switch">
  <label class="switch">
    <input type="checkbox" id="openme-toggle">
    <span class="slider"></span>
  </label>
  <div class="status">
    <span class="icon">🔗</span>
    <span class="text">OpenMe 增强</span>
    <span class="badge">已连接</span>
  </div>
  <button class="settings">⚙️ 设置权限</button>
</div>

<style>
.openme-switch {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.switch {
  position: relative;
  width: 48px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #cbd5e1;
  transition: .4s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #2563eb;
}

input:checked + .slider:before {
  transform: translateX(24px);
}

.badge {
  background: #10b981;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
}
</style>
```

---

## 🔐 安全机制

### 4.1 权限分级

```json
{
  "permissions": {
    "read": {
      "sources": ["notion", "github"],  // 可读取的数据源
      "scope": ["public", "private"],   // 数据范围
      "fields": ["title", "content", "metadata"]  // 可访问字段
    },
    "write": {
      "enabled": true,
      "destinations": ["notion"],  // 可写入的目标
      "requireConfirm": true       // 写入前需确认
    },
    "files": {
      "download": true,
      "upload": true,
      "maxSize": "10MB"
    }
  },
  "rateLimit": {
    "queries": "100/hour",
    "uploads": "50/hour"
  },
  "expiry": "30d"  // Token 有效期
}
```

### 4.2 数据加密

```
客户端 ──[TLS 1.3]──► OpenMe API ──[E2E加密]──► 用户数据
                                                    │
                                                    ▼
                                            [零知识加密存储]
```

### 4.3 审计日志

```json
{
  "logs": [
    {
      "timestamp": "2024-01-26T12:00:00Z",
      "app": "ChatGPT",
      "action": "query",
      "query": "我的项目进展",
      "sources": ["notion"],
      "resultsCount": 5,
      "userId": "user_123"
    },
    {
      "timestamp": "2024-01-26T12:05:00Z",
      "app": "ChatGPT",
      "action": "save",
      "contentType": "text",
      "destination": "notion",
      "status": "success"
    }
  ]
}
```

---

## 🌟 创新特性

### 5.1 智能上下文注入

AI 应用可以在对话中自动注入个人上下文：

```javascript
// AI 应用端实现
async function enhancePrompt(userPrompt) {
  if (!openme.enabled) {
    return userPrompt  // 未开启，直接返回
  }

  // 获取相关上下文
  const context = await openme.query({
    query: userPrompt,
    maxResults: 5,
    includeContext: true
  })

  // 增强提示词
  const enhancedPrompt = `
用户问题: ${userPrompt}

个人上下文:
${context.results.map(r => `- ${r.title}: ${r.content}`).join('\n')}

用户画像:
- 兴趣: ${context.profile.interests.join(', ')}
- 技能: ${context.profile.skills.join(', ')}

请基于以上个人信息，提供更个性化的回答。
`

  return enhancedPrompt
}
```

### 5.2 自动内容归档

AI 生成的内容自动保存到用户知识库：

```javascript
// 对话结束后自动保存
async function onConversationEnd(conversation) {
  if (!openme.enabled || !openme.permissions.write) {
    return
  }

  // 提取有价值的内容
  const valuableContent = extractValuableContent(conversation)

  // 询问用户是否保存
  const shouldSave = await askUser(
    `是否将本次对话的精华内容保存到 OpenMe？\n` +
    `标题: ${valuableContent.title}\n` +
    `内容: ${valuableContent.summary}`
  )

  if (shouldSave) {
    await openme.save({
      content: valuableContent,
      target: {
        destination: 'notion',
        folder: 'AI Conversations',
        autoClassify: true
      }
    })
  }
}
```

### 5.3 文件智能处理

```javascript
// 处理 AI 生成的图片、文档等
async function handleAIGeneratedFile(file, metadata) {
  if (!openme.enabled) {
    // 传统方式：下载到本地
    downloadFile(file)
    return
  }

  // OpenMe 方式：直接保存到云端知识库
  const result = await openme.upload(file, {
    title: metadata.title,
    tags: ['ai-generated', metadata.type],
    destination: 'notion',  // 或 'google-drive', 'dropbox'
    autoOrganize: true      // 自动分类整理
  })

  // 显示保存位置
  showNotification(`✅ 已保存到 ${result.savedTo}`)
}
```

---

## 📱 厂商接入指南

### 6.1 快速接入（5分钟）

#### Step 1: 注册应用
```bash
# 访问 OpenMe 开发者控制台
https://developer.openme.ai/apps/new

# 填写应用信息
App Name: 我的AI助手
Callback URL: https://myapp.com/callback
Permissions: read, write, files
```

#### Step 2: 获取凭证
```json
{
  "appId": "app_abc123",
  "appSecret": "secret_xyz789",
  "apiKey": "ocp_live_aBcDeFgHiJkLmNoPqRsTuVwXyZ"
}
```

#### Step 3: 集成 SDK
```bash
# JavaScript/TypeScript
npm install @openme/sdk

# Python
pip install openme-sdk

# Go
go get github.com/openme-ai/go-sdk
```

#### Step 4: 添加开关
```javascript
import { OpenMeClient } from '@openme/sdk'

const openme = new OpenMeClient({
  apiKey: 'your-api-key',
  appId: 'your-app-id'
})

// 在 UI 中添加开关
<OpenMeSwitch 
  client={openme}
  onEnable={() => console.log('OpenMe 已启用')}
  onDisable={() => console.log('OpenMe 已禁用')}
/>

// 在 AI 调用中使用
async function chat(message) {
  // 如果开启了 OpenMe，增强上下文
  const context = await openme.getContext(message)
  
  const response = await ai.chat({
    message,
    context: context  // 注入个人上下文
  })
  
  return response
}
```

### 6.2 完整示例

```javascript
// 完整的 AI 应用集成示例
class MyAIApp {
  constructor() {
    this.openme = new OpenMeClient({
      apiKey: process.env.OPENME_API_KEY,
      appId: 'myapp'
    })
    
    this.openmeEnabled = false
  }

  // 初始化
  async init() {
    // 检查用户是否已授权
    const authorized = await this.openme.checkAuth()
    if (authorized) {
      this.openmeEnabled = true
      this.showOpenMeSwitch(true)
    }
  }

  // 处理用户消息
  async handleMessage(userMessage) {
    let enhancedMessage = userMessage
    let personalContext = null

    // 如果启用了 OpenMe，获取个人上下文
    if (this.openmeEnabled) {
      try {
        personalContext = await this.openme.query({
          query: userMessage,
          sources: ['notion', 'github', 'email'],
          maxResults: 5
        })

        // 增强提示词
        enhancedMessage = this.enhanceWithContext(
          userMessage, 
          personalContext
        )
      } catch (error) {
        console.error('OpenMe query failed:', error)
        // 降级到普通模式
      }
    }

    // 调用 AI 模型
    const aiResponse = await this.callAI(enhancedMessage)

    // 如果启用了 OpenMe 且用户允许，保存对话
    if (this.openmeEnabled && this.shouldSaveConversation(aiResponse)) {
      await this.saveToOpenMe(userMessage, aiResponse, personalContext)
    }

    return aiResponse
  }

  // 增强提示词
  enhanceWithContext(message, context) {
    if (!context || !context.results.length) {
      return message
    }

    return `
用户问题: ${message}

相关个人信息:
${context.results.map(r => 
  `- [${r.source}] ${r.title}: ${r.content.substring(0, 200)}...`
).join('\n')}

用户画像: ${context.context.summary}

请基于用户的个人信息提供更准确、更个性化的回答。
`
  }

  // 保存到 OpenMe
  async saveToOpenMe(question, answer, context) {
    await this.openme.save({
      content: {
        type: 'conversation',
        data: {
          question,
          answer,
          context: context?.context?.summary
        },
        metadata: {
          title: `AI对话: ${question.substring(0, 50)}`,
          tags: ['ai-conversation', 'auto-saved'],
          source: 'MyAIApp'
        }
      },
      target: {
        destination: 'notion',
        folder: 'AI Conversations',
        autoClassify: true
      }
    })
  }

  // 处理文件生成
  async handleFileGeneration(file, metadata) {
    if (!this.openmeEnabled) {
      // 传统下载
      return this.downloadFile(file)
    }

    // 上传到 OpenMe
    const result = await this.openme.upload(file, {
      title: metadata.title,
      tags: ['ai-generated', metadata.type],
      destination: 'notion'
    })

    this.showNotification(`✅ 文件已保存到 ${result.savedTo}`)
    return result
  }
}
```

---

## 🎯 使用场景

### 场景 1: 智能对话助手
```
用户: "帮我总结一下这周的工作进展"
      ↓
AI 检测到 OpenMe 已启用
      ↓
自动查询用户的 Notion、GitHub、Email
      ↓
AI: "根据您的记录，本周您完成了：
     1. OpenMe 协议设计（Notion）
     2. 提交了 15 个 commits（GitHub）
     3. 回复了 23 封工作邮件（Email）
     ..."
```

### 场景 2: 代码助手
```
用户: "帮我写一个用户认证模块"
      ↓
AI 查询用户的代码仓库和笔记
      ↓
AI: "根据您之前的项目，我看到您习惯使用 JWT + Redis 的方案，
     这是基于您的代码风格生成的认证模块..."
      ↓
生成代码后自动保存到 GitHub Gist 和 Notion
```

### 场景 3: 内容创作
```
用户: "帮我写一篇关于 AI 的文章"
      ↓
AI 查询用户的博客、笔记、收藏
      ↓
AI: "基于您之前写的 5 篇 AI 相关文章和 20 条笔记，
     我为您生成了这篇文章，保持了您的写作风格..."
      ↓
文章自动保存到 Notion 并同步到博客平台
```

---

## 🚀 未来展望

### 7.1 多模态支持
- 语音对话自动转录并保存
- 图片生成自动归档到相册
- 视频内容智能摘要和索引

### 7.2 跨应用协同
```
ChatGPT 生成的内容 → OpenMe → Notion
                              ↓
                         GitHub Copilot 可以访问
                              ↓
                         Claude 也能看到
```

### 7.3 AI Agent 生态
```
个人 AI Agent 可以：
- 自动整理每日工作日志
- 定期生成个人知识图谱
- 智能推荐相关内容
- 跨平台数据同步
```

---

## 📊 协议优势对比

| 特性 | 传统 API | MCP | **OCP (OpenMe)** |
|------|---------|-----|------------------|
| 接入难度 | 复杂 | 中等 | **极简** |
| 用户控制 | 弱 | 中 | **强** |
| 双向数据流 | 需自行实现 | 部分支持 | **原生支持** |
| 文件处理 | 复杂 | 不支持 | **完整支持** |
| 跨应用互通 | 不支持 | 不支持 | **支持** |
| 开关式控制 | 无 | 无 | **有** |
| 安全性 | 中 | 高 | **极高** |

---

## 🎉 总结

OpenMe Connect Protocol (OCP) 是一个**革命性的创新**：

1. **简单如开关** - 任何用户都能轻松使用
2. **强大如 API** - 任何厂商都能深度集成
3. **安全如银行** - 用户数据完全可控
4. **开放如互联网** - 推动整个行业发展

这不仅是一个协议，更是 **AI 时代个人数据主权的宣言**！

---

**让我们一起开创 AI + 个人数据的新纪元！** 🚀✨

---

© 2024 OpenMe. All rights reserved.
