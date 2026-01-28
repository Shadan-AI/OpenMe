import { Client } from '@notionhq/client'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export class NotionConnector {
  async connect(accessToken: string) {
    return new Client({ auth: accessToken })
  }

  async syncData(userId: string, sourceId: string, accessToken: string) {
    try {
      const notion = await this.connect(accessToken)
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 搜索所有页面
      const response = await notion.search({
        filter: { property: 'object', value: 'page' },
        page_size: 100
      })

      let syncedCount = 0

      for (const page of response.results) {
        if (page.object !== 'page') continue

        try {
          // 获取页面内容
          const blocks = await notion.blocks.children.list({
            block_id: page.id
          })

          // 提取文本内容
          const content = this.extractContent(blocks.results)
          const title = this.extractTitle(page)

          // 保存到数据库
          await collection.updateOne(
            { user_id: userId, 'metadata.notion_id': page.id },
            {
              $set: {
                id: uuidv4(),
                user_id: userId,
                source_id: sourceId,
                source_type: 'notion',
                title,
                content,
                metadata: {
                  notion_id: page.id,
                  url: (page as any).url,
                  created_at: new Date((page as any).created_time),
                  updated_at: new Date((page as any).last_edited_time),
                  tags: []
                }
              }
            },
            { upsert: true }
          )

          syncedCount++
        } catch (error) {
          console.error(`Failed to sync page ${page.id}:`, error)
        }
      }

      // 更新同步时间
      await pgPool.query(
        'UPDATE data_sources SET last_sync_at = NOW(), status = $1 WHERE id = $2',
        ['connected', sourceId]
      )

      return { syncedCount }
    } catch (error) {
      console.error('Notion sync error:', error)
      await pgPool.query(
        'UPDATE data_sources SET status = $1 WHERE id = $2',
        ['error', sourceId]
      )
      throw error
    }
  }

  async save(userId: string, content: any, folder?: string) {
    // 实现保存到 Notion 的逻辑
    // 这里简化处理，实际需要创建 Notion 页面
    console.log('Saving to Notion:', { userId, folder })
    return { success: true }
  }

  private extractTitle(page: any): string {
    try {
      const titleProp = page.properties?.title || page.properties?.Name
      if (titleProp?.title?.[0]?.plain_text) {
        return titleProp.title[0].plain_text
      }
    } catch (error) {
      // ignore
    }
    return 'Untitled'
  }

  private extractContent(blocks: any[]): string {
    const texts: string[] = []

    for (const block of blocks) {
      try {
        const type = block.type
        const content = block[type]

        if (content?.rich_text) {
          const text = content.rich_text
            .map((t: any) => t.plain_text)
            .join('')
          if (text) texts.push(text)
        }
      } catch (error) {
        // ignore
      }
    }

    return texts.join('\n')
  }
}
