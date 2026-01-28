import { Router } from 'express'
import { authenticate } from '../middleware/auth'
import { autoRefreshToken } from '../middleware/tokenRefresh'
import { pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'
import { getConnector } from '../connectors'

const router = Router()

// 获取所有数据源
router.get('/', authenticate, async (req, res) => {
  try {
    const userId = (req as any).user.userId

    const result = await pgPool.query(
      'SELECT id, type, name, status, last_sync_at, created_at FROM data_sources WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    )

    res.json({ dataSources: result.rows })
  } catch (error) {
    console.error('Get data sources error:', error)
    res.status(500).json({ error: 'Failed to get data sources' })
  }
})

// 连接数据源
router.post('/', authenticate, async (req, res) => {
  try {
    const { type, name, accessToken, emailConfig } = req.body
    const userId = (req as any).user.userId

    const sourceId = uuidv4()

    // 构建 credentials
    let credentials: any = {}
    
    if (accessToken) {
      credentials = { access_token: accessToken }
    } else if (emailConfig) {
      credentials = { email_config: emailConfig }
    } else {
      return res.status(400).json({ error: 'Missing credentials' })
    }

    // 保存数据源配置
    await pgPool.query(
      `INSERT INTO data_sources (id, user_id, type, name, credentials, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [
        sourceId,
        userId,
        type,
        name,
        JSON.stringify(credentials),
        'connected'
      ]
    )

    // 触发初始同步
    const connector = getConnector(type)
    if (connector) {
      // 异步同步，不阻塞响应
      if (type === 'email' || type === 'gmail' || type === 'outlook') {
        connector.syncData(userId, sourceId, emailConfig).catch(console.error)
      } else {
        connector.syncData(userId, sourceId, accessToken).catch(console.error)
      }
    }

    res.json({
      success: true,
      sourceId,
      message: 'Data source connected, syncing in background'
    })
  } catch (error) {
    console.error('Connect data source error:', error)
    res.status(500).json({ error: 'Failed to connect data source' })
  }
})

// 同步数据源
router.post('/:id/sync', authenticate, autoRefreshToken, async (req, res) => {
  try {
    const { id } = req.params
    const userId = (req as any).user.userId

    // 获取数据源配置
    const result = await pgPool.query(
      'SELECT type, credentials FROM data_sources WHERE id = $1 AND user_id = $2',
      [id, userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Data source not found' })
    }

    const { type, credentials } = result.rows[0]

    // 触发同步
    const connector = getConnector(type)
    if (connector) {
      let syncResult
      
      if (type === 'email' || type === 'gmail' || type === 'outlook') {
        syncResult = await connector.syncData(userId, id, credentials.email_config)
      } else {
        syncResult = await connector.syncData(userId, id, credentials.access_token)
      }
      
      res.json({ success: true, ...syncResult })
    } else {
      res.status(400).json({ error: 'Unsupported data source type' })
    }
  } catch (error) {
    console.error('Sync data source error:', error)
    res.status(500).json({ error: 'Failed to sync data source' })
  }
})

// 删除数据源
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params
    const userId = (req as any).user.userId

    await pgPool.query(
      'DELETE FROM data_sources WHERE id = $1 AND user_id = $2',
      [id, userId]
    )

    res.json({ success: true })
  } catch (error) {
    console.error('Delete data source error:', error)
    res.status(500).json({ error: 'Failed to delete data source' })
  }
})

// 手动刷新 token
router.post('/:id/refresh-token', authenticate, async (req, res) => {
  try {
    const { id } = req.params
    const userId = (req as any).user.userId

    // 验证数据源所有权
    const result = await pgPool.query(
      'SELECT id FROM data_sources WHERE id = $1 AND user_id = $2',
      [id, userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Data source not found' })
    }

    const { tokenScheduler } = await import('../services/tokenScheduler')
    await tokenScheduler.refreshSingle(id)

    res.json({ success: true, message: 'Token refreshed successfully' })
  } catch (error) {
    console.error('Refresh token error:', error)
    res.status(500).json({ error: 'Failed to refresh token' })
  }
})

export default router
