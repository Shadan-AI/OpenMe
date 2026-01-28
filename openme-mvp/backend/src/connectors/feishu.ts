import axios from 'axios'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export class FeishuConnector {
  async syncData(userId: string, sourceId: string, accessToken: string) {
    try {
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 获取飞书文档列表
      const docs = await this.fetchDocs(accessToken)
      let syncedCount = 0

      for (const doc of docs) {
        const content = await this.fetchDocContent(accessToken, doc.obj_token, doc.obj_type)
        
        await collection.updateOne(
          { user_id: userId, 'metadata.feishu_id': doc.obj_token },
          {
            $set: {
              id: uuidv4(),
              user_id: userId,
              source_id: sourceId,
              source_type: 'feishu',
              title: doc.title,
              content,
              metadata: {
                feishu_id: doc.obj_token,
                doc_type: doc.obj_type,
                url: doc.url,
                created_at: new Date(doc.create_time * 1000),
                updated_at: new Date(doc.edit_time * 1000),
                tags: ['feishu', doc.obj_type]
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
      console.error('Feishu sync error:', error)
      await pgPool.query('UPDATE data_sources SET status = $1 WHERE id = $2', ['error', sourceId])
      throw error
    }
  }

  private async fetchDocs(accessToken: string) {
    const response = await axios.get('https://open.feishu.cn/open-apis/drive/v1/files', {
      headers: { Authorization: `Bearer ${accessToken}` },
      params: { page_size: 100 }
    })
    return response.data.data.files || []
  }

  private async fetchDocContent(accessToken: string, token: string, type: string) {
    let url = ''
    if (type === 'doc') {
      url = `https://open.feishu.cn/open-apis/docx/v1/documents/${token}/raw_content`
    } else if (type === 'sheet') {
      return '[表格内容]'
    } else if (type === 'bitable') {
      return '[多维表格内容]'
    }

    if (!url) return ''

    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${accessToken}` }
    })
    return response.data.data.content || ''
  }

  async save(userId: string, content: any) {
    return { success: true }
  }
}
