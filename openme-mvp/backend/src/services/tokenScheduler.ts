import { pgPool } from '../db'
import { tokenRefreshService } from './tokenRefresh'

export class TokenScheduler {
  private intervalId: NodeJS.Timeout | null = null

  // 启动定时刷新任务
  start() {
    // 每小时检查一次
    this.intervalId = setInterval(() => {
      this.checkAndRefreshTokens()
    }, 60 * 60 * 1000)

    // 立即执行一次
    this.checkAndRefreshTokens()

    console.log('✅ Token refresh scheduler started')
  }

  // 停止定时任务
  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
      console.log('Token refresh scheduler stopped')
    }
  }

  // 检查并刷新即将过期的 token
  async checkAndRefreshTokens() {
    try {
      // 获取所有需要刷新的数据源
      const result = await pgPool.query(`
        SELECT id, type, credentials, last_sync_at
        FROM data_sources
        WHERE status = 'connected'
          AND type IN ('feishu', 'dingtalk', 'wecom', 'baidupan', 'notion', 'github')
          AND (
            last_sync_at IS NULL 
            OR last_sync_at < NOW() - INTERVAL '1.5 hours'
          )
      `)

      console.log(`🔄 Checking ${result.rows.length} data sources for token refresh`)

      for (const source of result.rows) {
        try {
          await tokenRefreshService.refreshToken(
            source.id,
            source.type,
            source.credentials
          )
          console.log(`✅ Refreshed token for ${source.type} source ${source.id}`)
        } catch (error) {
          console.error(`❌ Failed to refresh token for ${source.id}:`, error)
          
          // 标记为错误状态
          await pgPool.query(
            'UPDATE data_sources SET status = $1 WHERE id = $2',
            ['error', source.id]
          )
        }
      }
    } catch (error) {
      console.error('Token refresh scheduler error:', error)
    }
  }

  // 手动刷新单个数据源的 token
  async refreshSingle(sourceId: string) {
    const result = await pgPool.query(
      'SELECT type, credentials FROM data_sources WHERE id = $1',
      [sourceId]
    )

    if (result.rows.length === 0) {
      throw new Error('Data source not found')
    }

    const { type, credentials } = result.rows[0]
    return await tokenRefreshService.refreshToken(sourceId, type, credentials)
  }
}

export const tokenScheduler = new TokenScheduler()
