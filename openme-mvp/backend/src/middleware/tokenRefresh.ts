import { Request, Response, NextFunction } from 'express'
import { pgPool } from '../db'
import { tokenRefreshService } from '../services/tokenRefresh'

// 自动刷新 token 的中间件
export async function autoRefreshToken(req: Request, res: Response, next: NextFunction) {
  try {
    const sourceId = req.params.id
    if (!sourceId) {
      return next()
    }

    // 获取数据源信息
    const result = await pgPool.query(
      'SELECT type, credentials, last_sync_at FROM data_sources WHERE id = $1',
      [sourceId]
    )

    if (result.rows.length === 0) {
      return next()
    }

    const { type, credentials, last_sync_at } = result.rows[0]

    // 检查是否需要刷新（超过 1.5 小时）
    const needsRefresh = !last_sync_at || 
      (Date.now() - new Date(last_sync_at).getTime()) > 1.5 * 60 * 60 * 1000

    if (needsRefresh && ['feishu', 'dingtalk', 'wecom', 'baidupan'].includes(type)) {
      console.log(`🔄 Auto-refreshing token for ${type} source ${sourceId}`)
      
      try {
        await tokenRefreshService.refreshToken(sourceId, type, credentials)
      } catch (error) {
        console.error('Auto token refresh failed:', error)
        // 继续执行，让后续逻辑处理错误
      }
    }

    next()
  } catch (error) {
    console.error('Token refresh middleware error:', error)
    next()
  }
}
