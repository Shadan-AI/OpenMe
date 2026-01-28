import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'
import { pgPool } from '../db'
import crypto from 'crypto'

const router = Router()

// 注册
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    // 检查用户是否存在
    const existing = await pgPool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    )

    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'Email already exists' })
    }

    // 哈希密码
    const hashedPassword = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    // 创建用户
    await pgPool.query(
      'INSERT INTO users (id, email, password, created_at) VALUES ($1, $2, $3, NOW())',
      [userId, email, hashedPassword]
    )

    // 生成 JWT
    const token = jwt.sign({ userId, email }, process.env.JWT_SECRET!, {
      expiresIn: '7d'
    })

    // 生成默认 API Key
    const apiKey = generateApiKey(userId)
    await pgPool.query(
      'INSERT INTO api_keys (id, user_id, key, name, created_at) VALUES ($1, $2, $3, $4, NOW())',
      [uuidv4(), userId, apiKey, 'Default Key']
    )

    res.json({
      token,
      user: { id: userId, email },
      apiKey
    })
  } catch (error) {
    console.error('Register error:', error)
    res.status(500).json({ error: 'Registration failed' })
  }
})

// 登录
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // 查找用户
    const result = await pgPool.query(
      'SELECT id, email, password FROM users WHERE email = $1',
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const user = result.rows[0]

    // 验证密码
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // 生成 JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    )

    res.json({
      token,
      user: { id: user.id, email: user.email }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Login failed' })
  }
})

// 生成 API Key
router.post('/api-keys', async (req, res) => {
  try {
    const { name } = req.body
    const userId = (req as any).user.userId

    const apiKey = generateApiKey(userId)
    const keyId = uuidv4()

    await pgPool.query(
      'INSERT INTO api_keys (id, user_id, key, name, created_at) VALUES ($1, $2, $3, $4, NOW())',
      [keyId, userId, apiKey, name || 'API Key']
    )

    res.json({ apiKey, name })
  } catch (error) {
    console.error('API Key generation error:', error)
    res.status(500).json({ error: 'Failed to generate API key' })
  }
})

// 生成 API Key 的辅助函数
function generateApiKey(userId: string): string {
  const keyId = crypto.randomBytes(4).toString('hex')
  const signature = crypto.randomBytes(16).toString('hex')
  
  // 格式: ocp_live_u{userId}_k{keyId}_{signature}
  return `ocp_live_u${userId.substring(0, 8)}_k${keyId}_${signature}`
}

export default router
