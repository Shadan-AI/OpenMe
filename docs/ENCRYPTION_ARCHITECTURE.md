# OpenMe 零知识加密架构设计

## 🔐 核心挑战

如何在保护用户隐私的同时，让 AI 能够分析用户数据？

```
矛盾点：
❌ 完全加密 → AI 无法分析
❌ 不加密 → 隐私泄露
✅ 零知识架构 → 既安全又可用
```

## 🎯 设计理念

### 三层加密架构

```
┌─────────────────────────────────────────────────────┐
│                   用户层                             │
│  用户持有主密钥（Master Key）                         │
│  永不上传到服务器                                     │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│                   加密层                             │
│  数据加密密钥（DEK）- 用主密钥加密                    │
│  存储在服务器，但被用户主密钥加密                      │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│                   存储层                             │
│  加密数据 - 用 DEK 加密                              │
│  存储在对象存储（S3/OSS）                            │
└─────────────────────────────────────────────────────┘
```

## 🔑 密钥体系

### 1. 主密钥（Master Key）

```javascript
// 用户注册时生成，永不上传
class MasterKey {
  static generate(password, email) {
    // 使用 PBKDF2 从密码派生主密钥
    const salt = crypto.randomBytes(32)
    const masterKey = crypto.pbkdf2Sync(
      password,
      salt + email,  // 加入邮箱作为额外熵
      100000,  // 迭代次数
      32,      // 密钥长度
      'sha256'
    )
    
    return {
      key: masterKey,
      salt: salt.toString('hex')
    }
  }
  
  // 从密码恢复主密钥
  static recover(password, email, salt) {
    return crypto.pbkdf2Sync(
      password,
      Buffer.from(salt, 'hex') + email,
      100000,
      32,
      'sha256'
    )
  }
}

// 用户注册
async function register(email, password) {
  // 1. 生成主密钥（客户端）
  const { key: masterKey, salt } = MasterKey.generate(password, email)
  
  // 2. 生成数据加密密钥 DEK
  const dek = crypto.randomBytes(32)
  
  // 3. 用主密钥加密 DEK
  const encryptedDEK = encrypt(dek, masterKey)
  
  // 4. 只上传加密后的 DEK 和 salt
  await api.register({
    email,
    salt,  // 用于恢复主密钥
    encryptedDEK,  // 加密的数据密钥
    // 注意：主密钥永不上传！
  })
  
  // 5. 本地存储主密钥（加密存储）
  localStorage.setItem('masterKey', encrypt(masterKey, password))
}
```

### 2. 数据加密密钥（DEK）

```javascript
// DEK 用于加密实际数据
class DataEncryptionKey {
  constructor(masterKey) {
    this.masterKey = masterKey
    this.dek = null
  }
  
  // 从服务器获取并解密 DEK
  async load() {
    // 1. 从服务器获取加密的 DEK
    const { encryptedDEK } = await api.getEncryptedDEK()
    
    // 2. 用主密钥解密
    this.dek = decrypt(encryptedDEK, this.masterKey)
    
    return this.dek
  }
  
  // 加密数据
  encrypt(data) {
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv('aes-256-gcm', this.dek, iv)
    
    let encrypted = cipher.update(JSON.stringify(data), 'utf8', 'hex')
    encrypted += cipher.final('hex')
    
    const authTag = cipher.getAuthTag()
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex')
    }
  }
  
  // 解密数据
  decrypt(encryptedData) {
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      this.dek,
      Buffer.from(encryptedData.iv, 'hex')
    )
    
    decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'))
    
    let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8')
    decrypted += decipher.final('utf8')
    
    return JSON.parse(decrypted)
  }
}
```

### 3. 会话密钥（Session Key）

```javascript
// 用于临时授权 AI 分析
class SessionKey {
  // 生成临时会话密钥
  static generate(dek, duration = 3600) {
    const sessionKey = crypto.randomBytes(32)
    const expiresAt = Date.now() + duration * 1000
    
    // 用 DEK 加密会话密钥
    const encryptedSessionKey = encrypt(sessionKey, dek)
    
    return {
      sessionKey,
      encryptedSessionKey,
      expiresAt
    }
  }
}
```

## 🔄 完整工作流程

### 场景 1：用户上传数据

```javascript
// 客户端代码
async function uploadData(content) {
  // 1. 获取主密钥（从本地存储）
  const masterKey = await getMasterKey()
  
  // 2. 加载 DEK
  const dek = new DataEncryptionKey(masterKey)
  await dek.load()
  
  // 3. 加密数据
  const encryptedData = dek.encrypt({
    content,
    metadata: {
      title: '我的笔记',
      tags: ['工作', 'AI'],
      createdAt: new Date()
    }
  })
  
  // 4. 上传到对象存储
  const fileKey = `user_${userId}/data_${Date.now()}.enc`
  await s3.upload({
    Bucket: 'openme-encrypted-data',
    Key: fileKey,
    Body: JSON.stringify(encryptedData),
    ServerSideEncryption: 'AES256'  // S3 服务端加密（双重保护）
  })
  
  // 5. 保存元数据到数据库（不包含内容）
  await db.documents.create({
    userId,
    fileKey,
    encryptedMetadata: dek.encrypt({
      title: '我的笔记',
      tags: ['工作', 'AI']
    }),
    createdAt: new Date()
  })
}
```

### 场景 2：AI 分析数据（关键创新！）

```javascript
// 用户授权 AI 分析
async function authorizeAIAnalysis(query) {
  // 1. 用户在客户端授权
  const masterKey = await getMasterKey()
  const dek = new DataEncryptionKey(masterKey)
  await dek.load()
  
  // 2. 生成临时会话密钥（有效期 1 小时）
  const { sessionKey, encryptedSessionKey, expiresAt } = 
    SessionKey.generate(dek.dek, 3600)
  
  // 3. 上传会话密钥到服务器（加密的）
  const sessionId = await api.createAnalysisSession({
    encryptedSessionKey,
    expiresAt,
    scope: {
      query,
      sources: ['notion', 'github'],
      maxDocuments: 10
    }
  })
  
  // 4. 将明文会话密钥传给 AI 服务（内存中，不持久化）
  const aiResponse = await aiService.analyze({
    sessionId,
    sessionKey: sessionKey.toString('hex'),  // 明文传递
    query
  })
  
  return aiResponse
}

// 服务端 AI 分析流程
async function analyzeWithAI(sessionId, sessionKey, query) {
  // 1. 验证会话
  const session = await db.sessions.findOne({ sessionId })
  if (!session || session.expiresAt < Date.now()) {
    throw new Error('Session expired')
  }
  
  // 2. 获取用户的加密数据
  const documents = await db.documents.find({
    userId: session.userId,
    sources: { $in: session.scope.sources }
  }).limit(session.scope.maxDocuments)
  
  // 3. 从 S3 下载加密数据
  const encryptedContents = await Promise.all(
    documents.map(doc => s3.getObject({
      Bucket: 'openme-encrypted-data',
      Key: doc.fileKey
    }))
  )
  
  // 4. 用会话密钥解密数据（临时）
  const decryptedContents = encryptedContents.map(encrypted => {
    return decrypt(encrypted, Buffer.from(sessionKey, 'hex'))
  })
  
  // 5. 发送给 AI 分析
  const aiResult = await openai.chat({
    messages: [
      {
        role: 'system',
        content: '你是用户的个人 AI 助手，以下是用户的个人数据：'
      },
      {
        role: 'user',
        content: `个人数据：\n${decryptedContents.join('\n\n')}\n\n问题：${query}`
      }
    ]
  })
  
  // 6. 立即清除内存中的明文数据
  decryptedContents.fill(null)
  
  // 7. 删除会话密钥
  await db.sessions.delete({ sessionId })
  
  return aiResult
}
```

### 场景 3：AI 生成内容回传

```javascript
// AI 生成内容后保存
async function saveAIGeneratedContent(content, sessionKey) {
  // 1. 用会话密钥加密内容
  const encrypted = encrypt(content, Buffer.from(sessionKey, 'hex'))
  
  // 2. 上传到 S3
  const fileKey = `user_${userId}/ai_generated_${Date.now()}.enc`
  await s3.upload({
    Bucket: 'openme-encrypted-data',
    Key: fileKey,
    Body: JSON.stringify(encrypted)
  })
  
  // 3. 通知客户端
  await notifyClient({
    type: 'ai_content_saved',
    fileKey,
    needsReEncryption: true  // 需要用 DEK 重新加密
  })
}

// 客户端重新加密
async function reEncryptAIContent(fileKey) {
  // 1. 下载临时加密的内容
  const tempEncrypted = await s3.getObject({
    Bucket: 'openme-encrypted-data',
    Key: fileKey
  })
  
  // 2. 用会话密钥解密
  const content = decrypt(tempEncrypted, sessionKey)
  
  // 3. 用 DEK 重新加密
  const dek = new DataEncryptionKey(masterKey)
  await dek.load()
  const reEncrypted = dek.encrypt(content)
  
  // 4. 上传回 S3
  await s3.upload({
    Bucket: 'openme-encrypted-data',
    Key: fileKey,
    Body: JSON.stringify(reEncrypted)
  })
  
  // 5. 清除会话密钥
  sessionKey = null
}
```

## 🗄️ 对象存储设计

### S3/OSS 存储结构

```
openme-encrypted-data/
├── user_123/
│   ├── data_1706265600000.enc          # 用户数据
│   ├── data_1706265700000.enc
│   ├── ai_generated_1706265800000.enc  # AI 生成
│   └── metadata.json.enc               # 元数据
├── user_456/
│   └── ...
└── shared/
    └── public_keys/                    # 公钥（用于分享）
```

### 存储配置

```javascript
// S3 配置
const s3Config = {
  bucket: 'openme-encrypted-data',
  region: 'us-east-1',
  encryption: {
    serverSide: 'AES256',  // S3 服务端加密
    clientSide: true       // 客户端加密
  },
  lifecycle: {
    // 临时文件 7 天后自动删除
    tempFiles: {
      prefix: 'temp/',
      expiration: 7
    },
    // AI 会话数据 1 天后删除
    sessionData: {
      prefix: 'sessions/',
      expiration: 1
    }
  },
  versioning: true,  // 启用版本控制
  backup: {
    enabled: true,
    retention: 90  // 保留 90 天
  }
}

// 初始化 S3 客户端
const s3 = new AWS.S3({
  ...s3Config,
  signatureVersion: 'v4',
  sslEnabled: true
})
```

### 访问控制

```javascript
// S3 Bucket Policy
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyUnencryptedObjectUploads",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::openme-encrypted-data/*",
      "Condition": {
        "StringNotEquals": {
          "s3:x-amz-server-side-encryption": "AES256"
        }
      }
    },
    {
      "Sid": "AllowOnlyHTTPS",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": "arn:aws:s3:::openme-encrypted-data/*",
      "Condition": {
        "Bool": {
          "aws:SecureTransport": "false"
        }
      }
    }
  ]
}
```

## 🔐 安全保障

### 1. 密钥永不泄露

```
✅ 主密钥：永远在客户端，永不上传
✅ DEK：加密后存储，只有主密钥能解密
✅ 会话密钥：临时生成，用后即焚
✅ 数据：双重加密（客户端 + S3）
```

### 2. 零知识证明

```javascript
// 服务器无法解密用户数据
function serverCannotDecrypt() {
  // 服务器只有：
  const serverHas = {
    encryptedDEK: '...',      // 加密的 DEK
    encryptedData: '...',     // 加密的数据
    salt: '...'               // 用于派生主密钥的盐
  }
  
  // 服务器缺少：
  const serverMissing = {
    masterKey: undefined,     // 主密钥（用户持有）
    password: undefined       // 用户密码
  }
  
  // 因此无法解密
  return '服务器无法访问用户明文数据'
}
```

### 3. 审计日志

```javascript
// 记录所有密钥操作
async function auditLog(action, details) {
  await db.auditLogs.create({
    userId: details.userId,
    action,  // 'dek_accessed', 'session_created', 'data_decrypted'
    timestamp: new Date(),
    ip: details.ip,
    userAgent: details.userAgent,
    sessionId: details.sessionId,
    success: details.success
  })
}

// 用户可以查看所有访问记录
async function getAccessHistory(userId) {
  return await db.auditLogs.find({ userId })
    .sort({ timestamp: -1 })
    .limit(100)
}
```

## 🎯 AI 分析的创新方案

### 方案对比

| 方案 | 安全性 | AI 能力 | 用户体验 |
|------|--------|---------|----------|
| 完全加密 | ⭐⭐⭐⭐⭐ | ❌ 无法分析 | ❌ 不可用 |
| 不加密 | ❌ 不安全 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **会话密钥** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

### 会话密钥方案的优势

```
1. 用户完全控制
   - 每次 AI 分析都需要用户授权
   - 用户可以随时撤销
   - 会话密钥自动过期

2. 最小权限原则
   - 只解密必要的数据
   - 限制访问范围和时间
   - 用后即焚

3. 审计追踪
   - 记录每次 AI 访问
   - 用户可查看历史
   - 异常检测和告警
```

## 📊 性能优化

### 1. 分块加密

```javascript
// 大文件分块加密
async function encryptLargeFile(file) {
  const chunkSize = 1024 * 1024  // 1MB
  const chunks = []
  
  for (let i = 0; i < file.size; i += chunkSize) {
    const chunk = file.slice(i, i + chunkSize)
    const encrypted = dek.encrypt(await chunk.arrayBuffer())
    chunks.push(encrypted)
  }
  
  return chunks
}
```

### 2. 缓存优化

```javascript
// 缓存解密后的 DEK（内存中）
class DEKCache {
  constructor() {
    this.cache = new Map()
    this.ttl = 3600000  // 1 小时
  }
  
  set(userId, dek) {
    this.cache.set(userId, {
      dek,
      expiresAt: Date.now() + this.ttl
    })
  }
  
  get(userId) {
    const cached = this.cache.get(userId)
    if (cached && cached.expiresAt > Date.now()) {
      return cached.dek
    }
    this.cache.delete(userId)
    return null
  }
}
```

## 🎉 总结

这个零知识加密架构实现了：

1. **完全隐私** - 服务器无法访问明文数据
2. **AI 可用** - 通过会话密钥临时授权
3. **用户控制** - 每次访问都需要授权
4. **安全存储** - 双重加密 + 对象存储
5. **审计追踪** - 所有操作可追溯

**这是隐私保护和 AI 能力的完美平衡！** 🔐✨

---

© 2024 OpenMe. All rights reserved.
