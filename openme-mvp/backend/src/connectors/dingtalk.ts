import axios from 'axios'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export class DingTalkConnector {
  async syncData(userId: string, sourceId: string, accessToken: string) {
    try {
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 获取钉钉文档列表
      const docs = await this.fetchDocs(accessToken)
      let syncedCount = 0

      for (const doc of docs) {
        const content = await this.fetchDocContent(accessToken, doc.dentryId)
        
        await collection.updateOne(
          { user_id: userId, 'metadata.dingtalk_id': doc.dentryId },
          {
            $set: {
              id: uuidv4(),
              user_id: userId,
              source_id: sourceId,
              source_type: 'dingtalk',
              title: doc.name,
              content,
              metadata: {
                dingtalk_id: doc.dentryId,
                space_id: doc.spaceId,
                url: doc.url,
                created_at: new Date(doc.createTime),
                updated_at: new Date(doc.modifiedTime),
                tags: ['dingtalk', 'doc']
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
      console.error('DingTalk sync error:', error)
      await pgPool.query('UPDATE data_sources SET status = $1 WHERE id = $2', ['error', sourceId])
      throw error
    }
  }

  private async fetchDocs(accessToken: string) {
    const response = await axios.post(
      'https://api.dingtalk.com/v1.0/doc/workspaces/docs/query',
      { maxResults: 100 },
      { headers: { 'x-acs-dingtalk-access-token': accessToken } }
    )
    return response.data.items || []
  }

  private async fetchDocContent(accessToken: string, dentryId: string) {
    const response = await axios.get(
      `https://api.dingtalk.com/v1.0/doc/dentries/${dentryId}/contents`,
      { headers: { 'x-acs-dingtalk-access-token': accessToken } }
    )
    return response.data.content || ''
  }

  async save(userId: string, content: any) {
    return { success: true }
  }
}
