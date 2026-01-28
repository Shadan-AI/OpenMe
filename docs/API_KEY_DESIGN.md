# OpenMe API Key 设计规范

## 🔑 设计理念

OpenMe API Key 采用**自包含设计**，将用户身份信息编码在 Key 中，实现：
- ✅ 无需额外传递 User ID
- ✅ 服务端自动解析用户身份
- ✅ 更安全的密钥管理
- ✅ 更简洁的 API 调用

## 📐 格式规范

### 完整格式
```
ocp_{env}_{user_encoded}_{key_id}_{signature}
```

### 组成部分

| 部分 | 说明 | 示例 | 长度 |
|------|------|------|------|
| `ocp` | 协议前缀 | ocp | 固定 |
| `env` | 环境标识 | live / test | 4-5 字符 |
| `user_encoded` | 加密的用户 ID | u7x9k2m | 7-10 字符 |
| `key_id` | 密钥 ID | k12345 | 6-8 字符 |
| `signature` | 签名校验 | a1b2c3...j0 | 20-32 字符 |

### 示例
```
生产环境:
ocp_live_u7x9k2m_k12345_a1b2c3d4e5f6g7h8i9j0

测试环境:
ocp_test_u7x9k2m_k12345_x9y8z7w6v5u4t3s2r1q0
```

## 🔐 安全设计

### 1. 用户 ID 加密

```javascript
// 加密算法（示例）
function encodeUserId(userId) {
  // 使用 Base62 编码 + 混淆
  const base62 = toBase62(userId)
  const shuffled = shuffle(base62, SECRET_KEY)
  return 'u' + shuffled
}

// 解密算法
function decodeUserId(encoded) {
  const shuffled = encoded.substring(1)  // 移除 'u' 前缀
  const base62 = unshuffle(shuffled, SECRET_KEY)
  return fromBase62(base62)
}

// 示例
encodeUserId(123456) // => "u7x9k2m"
decodeUserId("u7x9k2m") // => 123456
```

### 2. 签名生成

```javascript
// 签名算法
function generateSignature(userEncoded, keyId, secret) {
  const data = `${userEncoded}:${keyId}:${Date.now()}`
  const hash = hmacSHA256(data, secret)
  return hash.substring(0, 20)  // 取前 20 位
}

// 验证签名
function verifySignature(apiKey, secret) {
  const parts = apiKey.split('_')
  const [, env, userEncoded, keyId, signature] = parts
  
  const expected = generateSignature(userEncoded, keyId, secret)
  return signature === expected
}
```

### 3. 密钥轮换

```javascript
// 支持多个密钥同时有效
const API_KEYS = [
  {
    id: 'k12345',
    created: '2024-01-01',
    status: 'active'
  },
  {
    id: 'k12346',
    created: '2024-01-15',
    status: 'active'
  },
  {
    id: 'k12344',
    created: '2023-12-01',
    status: 'revoked'  // 已撤销
  }
]

// 验证时检查密钥状态
function validateApiKey(apiKey) {
  const { keyId } = parseApiKey(apiKey)
  const key = API_KEYS.find(k => k.id === keyId)
  
  if (!key || key.status !== 'active') {
    throw new Error('API Key is invalid or revoked')
  }
  
  return true
}
```

## 🛠️ 生成流程

### 客户端生成（用户控制台）

```javascript
// 用户在控制台点击"生成 API Key"
async function generateApiKey(userId) {
  // 1. 生成密钥 ID
  const keyId = 'k' + generateRandomId()
  
  // 2. 加密用户 ID
  const userEncoded = encodeUserId(userId)
  
  // 3. 生成签名
  const signature = generateSignature(userEncoded, keyId, SECRET_KEY)
  
  // 4. 组合完整 Key
  const apiKey = `ocp_live_${userEncoded}_${keyId}_${signature}`
  
  // 5. 保存到数据库
  await db.apiKeys.create({
    userId,
    keyId,
    apiKey,
    createdAt: new Date(),
    status: 'active'
  })
  
  // 6. 返回给用户（只显示一次）
  return {
    apiKey,
    keyId,
    createdAt: new Date()
  }
}
```

### 服务端验证

```javascript
// API 请求中间件
async function validateRequest(req, res, next) {
  const apiKey = req.headers['x-openme-api-key']
  
  if (!apiKey) {
    return res.status(401).json({ error: 'Missing API Key' })
  }
  
  try {
    // 1. 解析 API Key
    const { userId, keyId, env } = parseApiKey(apiKey)
    
    // 2. 验证签名
    if (!verifySignature(apiKey, SECRET_KEY)) {
      return res.status(401).json({ error: 'Invalid signature' })
    }
    
    // 3. 检查密钥状态
    const key = await db.apiKeys.findOne({ keyId, userId })
    if (!key || key.status !== 'active') {
      return res.status(401).json({ error: 'API Key revoked or invalid' })
    }
    
    // 4. 检查环境匹配
    if (env !== process.env.NODE_ENV) {
      return res.status(401).json({ error: 'Environment mismatch' })
    }
    
    // 5. 记录使用日志
    await db.apiKeyUsage.create({
      keyId,
      userId,
      endpoint: req.path,
      timestamp: new Date()
    })
    
    // 6. 将用户信息附加到请求
    req.openme = { userId, keyId }
    next()
    
  } catch (error) {
    return res.status(401).json({ error: 'Invalid API Key' })
  }
}
```

## 📊 数据库设计

```sql
-- API Keys 表
CREATE TABLE api_keys (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  key_id VARCHAR(10) UNIQUE NOT NULL,
  api_key VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100),  -- 用户给密钥起的名字
  status VARCHAR(20) DEFAULT 'active',  -- active, revoked, expired
  created_at TIMESTAMP DEFAULT NOW(),
  last_used_at TIMESTAMP,
  expires_at TIMESTAMP,  -- 可选的过期时间
  permissions JSONB,  -- 权限配置
  rate_limit JSONB,  -- 速率限制
  INDEX idx_user_id (user_id),
  INDEX idx_key_id (key_id),
  INDEX idx_status (status)
);

-- API Key 使用日志
CREATE TABLE api_key_usage (
  id SERIAL PRIMARY KEY,
  key_id VARCHAR(10) NOT NULL,
  user_id INTEGER NOT NULL,
  endpoint VARCHAR(200),
  method VARCHAR(10),
  status_code INTEGER,
  response_time INTEGER,  -- 毫秒
  timestamp TIMESTAMP DEFAULT NOW(),
  INDEX idx_key_id (key_id),
  INDEX idx_timestamp (timestamp)
);
```

## 🎯 使用场景

### 场景 1：开发者本地测试

```javascript
// .env 文件
OPENME_API_KEY=ocp_test_u7x9k2m_k12345_x9y8z7w6v5u4t3s2r1q0

// 代码中使用
const openme = new OpenMeClient({
  apiKey: process.env.OPENME_API_KEY,
  appId: 'my-app'
})

// 无需传递 userId，自动从 API Key 解析
const results = await openme.query({ query: '我的笔记' })
```

### 场景 2：生产环境部署

```javascript
// 环境变量
OPENME_API_KEY=ocp_live_u7x9k2m_k67890_a1b2c3d4e5f6g7h8i9j0

// 服务端代码
app.post('/api/chat', async (req, res) => {
  const openme = new OpenMeClient({
    apiKey: process.env.OPENME_API_KEY,
    appId: 'production-app'
  })
  
  // API Key 自动识别用户
  const context = await openme.query({
    query: req.body.message
  })
  
  res.json({ context })
})
```

### 场景 3：多用户 SaaS 应用

```javascript
// 每个用户有自己的 API Key
const userApiKeys = {
  'user_123': 'ocp_live_u7x9k2m_k12345_...',
  'user_456': 'ocp_live_u3a5b7c_k12346_...',
  'user_789': 'ocp_live_u9d2e4f_k12347_...'
}

// 根据登录用户选择对应的 API Key
app.post('/api/query', async (req, res) => {
  const userId = req.session.userId
  const apiKey = userApiKeys[userId]
  
  const openme = new OpenMeClient({
    apiKey,  // 自动识别用户
    appId: 'saas-app'
  })
  
  const results = await openme.query({
    query: req.body.query
  })
  
  res.json(results)
})
```

## 🔒 安全最佳实践

### 1. 密钥存储
```bash
# ✅ 推荐：使用环境变量
export OPENME_API_KEY="ocp_live_..."

# ✅ 推荐：使用密钥管理服务
aws secretsmanager get-secret-value --secret-id openme-api-key

# ❌ 不推荐：硬编码在代码中
const apiKey = "ocp_live_..."  // 危险！
```

### 2. 密钥轮换
```javascript
// 定期轮换密钥（建议 90 天）
async function rotateApiKey(oldKeyId) {
  // 1. 生成新密钥
  const newKey = await generateApiKey(userId)
  
  // 2. 保持旧密钥 30 天有效期（过渡期）
  await db.apiKeys.update(oldKeyId, {
    status: 'rotating',
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  })
  
  // 3. 通知用户更新
  await sendEmail(user, {
    subject: 'API Key 轮换通知',
    body: `新密钥: ${newKey.apiKey}\n旧密钥将在 30 天后失效`
  })
  
  return newKey
}
```

### 3. 权限控制
```javascript
// API Key 可以设置细粒度权限
const apiKey = await generateApiKey(userId, {
  permissions: {
    read: ['notion', 'github'],  // 只能读取这些数据源
    write: ['notion'],  // 只能写入 Notion
    files: {
      download: true,
      upload: false  // 不允许上传
    }
  },
  rateLimit: {
    queries: 100,  // 每小时 100 次查询
    uploads: 0     // 不允许上传
  }
})
```

## 📈 监控和审计

```javascript
// 实时监控 API Key 使用情况
async function monitorApiKeyUsage() {
  const stats = await db.apiKeyUsage.aggregate([
    {
      $group: {
        _id: '$keyId',
        totalRequests: { $sum: 1 },
        avgResponseTime: { $avg: '$responseTime' },
        errorRate: {
          $avg: {
            $cond: [{ $gte: ['$statusCode', 400] }, 1, 0]
          }
        }
      }
    }
  ])
  
  // 异常检测
  stats.forEach(stat => {
    if (stat.errorRate > 0.1) {
      alert(`API Key ${stat._id} 错误率过高: ${stat.errorRate * 100}%`)
    }
    if (stat.avgResponseTime > 1000) {
      alert(`API Key ${stat._id} 响应时间过长: ${stat.avgResponseTime}ms`)
    }
  })
}
```

## 🎉 总结

OpenMe API Key 的自包含设计带来了：

1. **更简洁** - 只需一个 Header，无需额外参数
2. **更安全** - 加密用户 ID，签名验证
3. **更灵活** - 支持权限控制和密钥轮换
4. **更易用** - 开发者体验极佳

这是 API 认证设计的最佳实践！✨

---

© 2024 OpenMe. All rights reserved.
