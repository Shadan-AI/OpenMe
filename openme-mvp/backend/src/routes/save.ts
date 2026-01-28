import { Router } from 'express'
import { authenticate } from '../middleware/auth'
import { getMongoDb } from '../db'
import { SaveRequest } from '../types'
import { v4 as uuidv4 } from 'uuid'
import { getConnector } from '../connectors'

const router = Router()

// 保存内容
router.post('/', authenticate, async (req, res) => {
  try {
    const { content, target }: SaveRequest = req.body
    const userId = (req as any).user.userId

    // 保存到 MongoDB
    const db = getMongoDb()
    const collection = db.collection('documents')

    const document = {
      id: uuidv4(),
      user_id: userId,
      source_id: 'ai-generated',
      source_type: target.destination,
      title: content.metadata?.title || 'AI Generated Content',
      content: content.data,
      metadata: {
        ...content.metadata,
        tags: content.metadata?.tags || ['ai-generated'],
        created_at: new Date(),
        updated_at: new Date(),
        type: content.type
      }
    }

    await collection.insertOne(document)

    // 如果指定了目标数据源，同步到该数据源
    if (target.destination !== 'openme') {
      try {
        const connector = getConnector(target.destination)
        if (connector) {
          await connector.save(userId, content, target.folder)
        }
      } catch (error) {
        console.error('Failed to sync to data source:', error)
        // 继续执行，不阻塞保存
      }
    }

    res.json({
      success: true,
      id: document.id,
      message: 'Content saved successfully'
    })
  } catch (error) {
    console.error('Save error:', error)
    res.status(500).json({ error: 'Failed to save content' })
  }
})

export default router
