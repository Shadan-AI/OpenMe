import axios from 'axios'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export class BaiduPanConnector {
  async syncData(userId: string, sourceId: string, accessToken: string) {
    try {
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 获取百度网盘文件列表（仅文档类型）
      const files = await this.fetchFiles(accessToken)
      let syncedCount = 0

      for (const file of files) {
        // 只处理文本文件
        if (!this.isTextFile(file.server_filename)) continue

        const content = await this.fetchFileContent(accessToken, file.fs_id)
        
        await collection.updateOne(
          { user_id: userId, 'metadata.baidupan_id': file.fs_id.toString() },
          {
            $set: {
              id: uuidv4(),
              user_id: userId,
              source_id: sourceId,
              source_type: 'baidupan',
              title: file.server_filename,
              content,
              metadata: {
                baidupan_id: file.fs_id.toString(),
                path: file.path,
                size: file.size,
                created_at: new Date(file.server_ctime * 1000),
                updated_at: new Date(file.server_mtime * 1000),
                tags: ['baidupan', this.getFileType(file.server_filename)]
              }
            }
          },
          { upsert: true }
        )
        syncedCount++
      }

      await pgPool.query(
        'UPDATE data_sources SET last_sync_at = NOW(), status = $1 WHERE id = $2',
        ['connected', sourceId]
      )

      return { syncedCount }
    } catch (error) {
      console.error('BaiduPan sync error:', error)
      await pgPool.query('UPDATE data_sources SET status = $1 WHERE id = $2', ['error', sourceId])
      throw error
    }
  }

  private async fetchFiles(accessToken: string, dir = '/') {
    const response = await axios.get('https://pan.baidu.com/rest/2.0/xpan/file', {
      params: {
        method: 'list',
        access_token: accessToken,
        dir,
        limit: 100
      }
    })
    return response.data.list || []
  }

  private async fetchFileContent(accessToken: string, fsId: number) {
    try {
      // 获取下载链接
      const dlinkRes = await axios.get('https://pan.baidu.com/rest/2.0/xpan/file', {
        params: {
          method: 'filemetas',
          access_token: accessToken,
          fsids: `[${fsId}]`,
          dlink: 1
        }
      })

      const dlink = dlinkRes.data.list?.[0]?.dlink
      if (!dlink) return ''

      // 下载文件内容
      const contentRes = await axios.get(dlink, {
        params: { access_token: accessToken },
        responseType: 'text',
        maxContentLength: 1024 * 1024 // 限制 1MB
      })

      return contentRes.data.substring(0, 10000)
    } catch (error) {
      console.error('Failed to fetch file content:', error)
      return ''
    }
  }

  private isTextFile(filename: string): boolean {
    const textExts = ['.txt', '.md', '.doc', '.docx', '.pdf']
    return textExts.some(ext => filename.toLowerCase().endsWith(ext))
  }

  private getFileType(filename: string): string {
    const ext = filename.split('.').pop()?.toLowerCase()
    return ext || 'file'
  }

  async save(userId: string, content: any) {
    return { success: true }
  }
}
