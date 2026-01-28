import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { pgPool } from '../db'

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    // 检查 JWT Token
    const authHeader = req.headers.authorization
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.substring(7)
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
      ;(req as any).user = decoded
      return next()
    }

    // 检查 API Key
    const apiKey = req.headers['x-openme-api-key'] as string
    if (apiKey) {
      const result = await pgPool.query(
        'SELECT user_id FROM api_keys WHERE key = $1',
        [apiKey]
      )

      if (result.rows.length > 0) {
        ;(req as any).user = { userId: result.rows[0].user_id }
        
        // 更新最后使用时间
        await pgPool.query(
          'UPDATE api_keys SET last_used_at = NOW() WHERE key = $1',
          [apiKey]
        )
        
        return next()
      }
    }

    res.status(401).json({ error: 'Unauthorized' })
  } catch (error) {
    console.error('Auth error:', error)
    res.status(401).json({ error: 'Invalid token' })
  }
}
