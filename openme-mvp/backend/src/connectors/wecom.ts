import axios from 'axios'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export class WeComConnector {
  async syncData(userId: string, sourceId: string, accessToken: string) {
    try {
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 获取企业微信文档列表
      const docs = await this.fetchDocs(accessToken)
      let syncedCount = 0

      for (const doc of docs) {
        const content = await this.fetchDocContent(accessToken, doc.docid)
        
        await collection.updateOne(
          { user_id: userId, 'metadata.wecom_id': doc.docid },
          {
            $set: {
              id: uuidv4(),
              user_id: userId,
              source_id: sourceId,
              source_type: 'wecom',
              title: doc.doc_name,
              content,
              metadata: {
                wecom_id: doc.docid,
                spaceid: doc.spaceid,
                created_at: new Date(doc.create_time * 1000),
                updated_at: new Date(doc.update_time * 1000),
                tags: ['wecom', 'doc']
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
      console.error('WeCom sync error:', error)
      await pgPool.query('UPDATE data_sources SET status = $1 WHERE id = $2', ['error', sourceId])
      throw error
    }
  }

  private async fetchDocs(accessToken: string) {
    const response = await axios.post(
      'https://qyapi.weixin.qq.com/cgi-bin/wedoc/doc_list',
      { limit: 100 },
      { params: { access_token: accessToken } }
    )
    return response.data.doc_list || []
  }

  private async fetchDocContent(accessToken: string, docid: string) {
    const response = await axios.post(
      'https://qyapi.weixin.qq.com/cgi-bin/wedoc/doc_get_content',
      { docid },
      { params: { access_token: accessToken } }
    )
    return response.data.content || ''
  }

  async save(userId: string, content: any) {
    return { success: true }
  }
}
