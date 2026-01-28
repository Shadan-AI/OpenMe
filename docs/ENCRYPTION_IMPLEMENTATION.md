# OpenMe 加密实现示例

## 🔐 客户端实现

### 完整的加密客户端

```typescript
// encryption-client.ts

import crypto from 'crypto'

export class OpenMeEncryption {
  private masterKey: Buffer | null = null
  private dek: Buffer | null = null
  
  /**
   * 用户注册 - 生成密钥体系
   */
  async register(email: string, password: string) {
    // 1. 生成主密钥
    const salt = crypto.randomBytes(32)
    this.masterKey = crypto.pbkdf2Sync(
      password,
      Buffer.concat([salt, Buffer.from(email)]),
      100000,
      32,
      'sha256'
    )
    
    // 2. 生成数据加密密钥 DEK
    this.dek = crypto.randomBytes(32)
    
    // 3. 用主密钥加密 DEK
    const encryptedDEK = this.encryptWithMasterKey(this.dek)
    
    // 4. 上传到服务器（只上传加密的 DEK）
    await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        salt: salt.toString('hex'),
        encryptedDEK: encryptedDEK.toString('hex')
      })
    })
    
    // 5. 本地存储（加密）
    this.saveToLocal(password)
    
    return {
      masterKey: this.masterKey.toString('hex'),
      dek: this.dek.toString('hex')
    }
  }
  
  /**
   * 用户登录 - 恢复密钥
   */
  async login(email: string, password: string) {
    // 1. 获取 salt 和加密的 DEK
    const response = await fetch(`/api/login?email=${email}`)
    const { salt, encryptedDEK } = await response.json()
    
    // 2. 从密码恢复主密钥
    this.masterKey = crypto.pbkdf2Sync(
      password,
      Buffer.concat([Buffer.from(salt, 'hex'), Buffer.from(email)]),
      100000,
      32,
      'sha256'
    )
    
    // 3. 解密 DEK
    this.dek = this.decryptWithMasterKey(Buffer.from(encryptedDEK, 'hex'))
    
    // 4. 本地存储
    this.saveToLocal(password)
    
    return true
  }
  
  /**
   * 加密数据
   */
  encryptData(data: any): EncryptedData {
    if (!this.dek) throw new Error('DEK not loaded')
    
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv('aes-256-gcm', this.dek, iv)
    
    const plaintext = JSON.stringify(data)
    let encrypted = cipher.update(plaintext, 'utf8', 'hex')
    encrypted += cipher.final('hex')
    
    const authTag = cipher.getAuthTag()
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex')
    }
  }
  
  /**
   * 解密数据
   */
  decryptData(encryptedData: EncryptedData): any {
    if (!this.dek) throw new Error('DEK not loaded')
    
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
  
  /**
   * 生成会话密钥（用于 AI 分析）
   */
  generateSessionKey(duration: number = 3600): SessionKeyPair {
    const sessionKey = crypto.randomBytes(32)
    const expiresAt = Date.now() + duration * 1000
    
    // 用 DEK 加密会话密钥
    const encryptedSessionKey = this.encryptWithDEK(sessionKey)
    
    return {
      sessionKey: sessionKey.toString('hex'),
      encryptedSessionKey: encryptedSessionKey.toString('hex'),
      expiresAt
    }
  }
  
  /**
   * 用主密钥加密
   */
  private encryptWithMasterKey(data: Buffer): Buffer {
    if (!this.masterKey) throw new Error('Master key not loaded')
    
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv('aes-256-gcm', this.masterKey, iv)
    
    const encrypted = Buffer.concat([
      cipher.update(data),
      cipher.final()
    ])
    
    const authTag = cipher.getAuthTag()
    
    // 返回: iv + authTag + encrypted
    return Buffer.concat([iv, authTag, encrypted])
  }
  
  /**
   * 用主密钥解密
   */
  private decryptWithMasterKey(encryptedData: Buffer): Buffer {
    if (!this.masterKey) throw new Error('Master key not loaded')
    
    const iv = encryptedData.slice(0, 16)
    const authTag = encryptedData.slice(16, 32)
    const encrypted = encryptedData.slice(32)
    
    const decipher = crypto.createDecipheriv('aes-256-gcm', this.masterKey, iv)
    decipher.setAuthTag(authTag)
    
    return Buffer.concat([
      decipher.update(encrypted),
      decipher.final()
    ])
  }
  
  /**
   * 用 DEK 加密
   */
  private encryptWithDEK(data: Buffer): Buffer {
    if (!this.dek) throw new Error('DEK not loaded')
    
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv('aes-256-gcm', this.dek, iv)
    
    const encrypted = Buffer.concat([
      cipher.update(data),
      cipher.final()
    ])
    
    const authTag = cipher.getAuthTag()
    
    return Buffer.concat([iv, authTag, encrypted])
  }
  
  /**
   * 本地存储（加密）
   */
  private saveToLocal(password: string) {
    if (!this.masterKey || !this.dek) return
    
    const data = {
      masterKey: this.masterKey.toString('hex'),
      dek: this.dek.toString('hex')
    }
    
    // 用密码加密后存储
    const encrypted = this.encryptWithPassword(JSON.stringify(data), password)
    localStorage.setItem('openme_keys', encrypted)
  }
  
  /**
   * 从本地恢复
   */
  private loadFromLocal(password: string) {
    const encrypted = localStorage.getItem('openme_keys')
    if (!encrypted) return false
    
    try {
      const decrypted = this.decryptWithPassword(encrypted, password)
      const data = JSON.parse(decrypted)
      
      this.masterKey = Buffer.from(data.masterKey, 'hex')
      this.dek = Buffer.from(data.dek, 'hex')
      
      return true
    } catch {
      return false
    }
  }
  
  private encryptWithPassword(data: string, password: string): string {
    const salt = crypto.randomBytes(16)
    const key = crypto.pbkdf2Sync(password, salt, 10000, 32, 'sha256')
    const iv = crypto.randomBytes(16)
    
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv)
    let encrypted = cipher.update(data, 'utf8', 'hex')
    encrypted += cipher.final('hex')
    
    return salt.toString('hex') + ':' + iv.toString('hex') + ':' + encrypted
  }
  
  private decryptWithPassword(encrypted: string, password: string): string {
    const parts = encrypted.split(':')
    const salt = Buffer.from(parts[0], 'hex')
    const iv = Buffer.from(parts[1], 'hex')
    const encryptedData = parts[2]
    
    const key = crypto.pbkdf2Sync(password, salt, 10000, 32, 'sha256')
    
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv)
    let decrypted = decipher.update(encryptedData, 'hex', 'utf8')
    decrypted += decipher.final('utf8')
    
    return decrypted
  }
}

interface EncryptedData {
  encrypted: string
  iv: string
  authTag: string
}

interface SessionKeyPair {
  sessionKey: string
  encryptedSessionKey: string
  expiresAt: number
}
```

## 🖥️ 服务端实现

### AI 分析服务

```typescript
// ai-analysis-service.ts

import { S3 } from 'aws-sdk'
import crypto from 'crypto'

export class AIAnalysisService {
  private s3: S3
  
  constructor() {
    this.s3 = new S3({
      region: 'us-east-1',
      signatureVersion: 'v4'
    })
  }
  
  /**
   * 创建分析会话
   */
  async createSession(userId: string, encryptedSessionKey: string, scope: any) {
    const sessionId = crypto.randomBytes(16).toString('hex')
    const expiresAt = Date.now() + 3600000  // 1 小时
    
    // 保存会话信息
    await db.sessions.create({
      sessionId,
      userId,
      encryptedSessionKey,
      scope,
      expiresAt,
      createdAt: new Date()
    })
    
    return sessionId
  }
  
  /**
   * AI 分析（使用会话密钥）
   */
  async analyze(sessionId: string, sessionKey: string, query: string) {
    // 1. 验证会话
    const session = await db.sessions.findOne({ sessionId })
    if (!session || session.expiresAt < Date.now()) {
      throw new Error('Session expired or invalid')
    }
    
    // 2. 获取用户的加密数据
    const documents = await db.documents.find({
      userId: session.userId,
      sources: { $in: session.scope.sources }
    }).limit(session.scope.maxDocuments || 10)
    
    // 3. 从 S3 下载并解密
    const decryptedContents = await this.decryptDocuments(
      documents,
      sessionKey
    )
    
    // 4. 调用 AI 分析
    const aiResult = await this.callAI(query, decryptedContents)
    
    // 5. 清理内存
    decryptedContents.fill(null)
    
    // 6. 记录审计日志
    await this.auditLog(session.userId, sessionId, 'ai_analysis', {
      query,
      documentsCount: documents.length
    })
    
    return aiResult
  }
  
  /**
   * 解密文档
   */
  private async decryptDocuments(documents: any[], sessionKey: string) {
    const decrypted = []
    
    for (const doc of documents) {
      // 从 S3 下载
      const encrypted = await this.s3.getObject({
        Bucket: 'openme-encrypted-data',
        Key: doc.fileKey
      }).promise()
      
      // 用会话密钥解密
      const content = this.decrypt(
        JSON.parse(encrypted.Body.toString()),
        Buffer.from(sessionKey, 'hex')
      )
      
      decrypted.push(content)
    }
    
    return decrypted
  }
  
  /**
   * 解密单个数据
   */
  private decrypt(encryptedData: any, key: Buffer): string {
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      key,
      Buffer.from(encryptedData.iv, 'hex')
    )
    
    decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'))
    
    let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8')
    decrypted += decipher.final('utf8')
    
    return decrypted
  }
  
  /**
   * 调用 AI
   */
  private async callAI(query: string, contents: string[]) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: '你是用户的个人 AI 助手。以下是用户的个人数据，请基于这些数据回答问题。'
          },
          {
            role: 'user',
            content: `个人数据：\n${contents.join('\n\n')}\n\n问题：${query}`
          }
        ]
      })
    })
    
    return await response.json()
  }
  
  /**
   * 保存 AI 生成的内容
   */
  async saveAIContent(sessionId: string, sessionKey: string, content: any) {
    const session = await db.sessions.findOne({ sessionId })
    if (!session) throw new Error('Invalid session')
    
    // 用会话密钥加密
    const encrypted = this.encrypt(content, Buffer.from(sessionKey, 'hex'))
    
    // 上传到 S3
    const fileKey = `user_${session.userId}/ai_generated_${Date.now()}.enc`
    await this.s3.putObject({
      Bucket: 'openme-encrypted-data',
      Key: fileKey,
      Body: JSON.stringify(encrypted),
      ServerSideEncryption: 'AES256'
    }).promise()
    
    // 通知客户端重新加密
    await this.notifyClient(session.userId, {
      type: 'ai_content_saved',
      fileKey,
      needsReEncryption: true
    })
    
    return { fileKey }
  }
  
  private encrypt(data: any, key: Buffer): any {
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
    
    const plaintext = JSON.stringify(data)
    let encrypted = cipher.update(plaintext, 'utf8', 'hex')
    encrypted += cipher.final('hex')
    
    const authTag = cipher.getAuthTag()
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex')
    }
  }
  
  private async auditLog(userId: string, sessionId: string, action: string, details: any) {
    await db.auditLogs.create({
      userId,
      sessionId,
      action,
      details,
      timestamp: new Date()
    })
  }
  
  private async notifyClient(userId: string, message: any) {
    // 通过 WebSocket 或推送通知
    await websocket.send(userId, message)
  }
}
```

## 🎯 使用示例

### 完整流程示例

```typescript
// 用户端完整流程
async function completeWorkflow() {
  const encryption = new OpenMeEncryption()
  
  // 1. 注册
  await encryption.register('user@example.com', 'password123')
  
  // 2. 加密并上传数据
  const myData = {
    title: '我的工作笔记',
    content: '今天完成了 OpenMe 加密架构设计...',
    tags: ['工作', 'AI', '加密']
  }
  
  const encrypted = encryption.encryptData(myData)
  
  await fetch('/api/upload', {
    method: 'POST',
    body: JSON.stringify({
      encrypted,
      metadata: {
        title: myData.title,
        tags: myData.tags
      }
    })
  })
  
  // 3. 授权 AI 分析
  const { sessionKey, encryptedSessionKey, expiresAt } = 
    encryption.generateSessionKey(3600)
  
  const sessionId = await fetch('/api/ai/session', {
    method: 'POST',
    body: JSON.stringify({
      encryptedSessionKey,
      expiresAt,
      scope: {
        sources: ['notion', 'github'],
        maxDocuments: 10
      }
    })
  }).then(r => r.json())
  
  // 4. 发起 AI 分析
  const aiResult = await fetch('/api/ai/analyze', {
    method: 'POST',
    body: JSON.stringify({
      sessionId,
      sessionKey,  // 明文传递（仅此一次）
      query: '总结我最近的工作进展'
    })
  }).then(r => r.json())
  
  console.log('AI 分析结果:', aiResult)
  
  // 5. 会话密钥用后即焚
  // sessionKey 自动过期，无需手动清理
}
```

---

© 2024 OpenMe. All rights reserved.
