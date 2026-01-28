import { Router } from 'express'
import { authenticate } from '../middleware/auth'
import { getMongoDb } from '../db'

const router = Router()

// 获取用户画像
router.get('/', authenticate, async (req, res) => {
  try {
    const userId = (req as any).user.userId
    const db = getMongoDb()
    const collection = db.collection('documents')

    // 获取最近的文档
    const recentDocs = await collection
      .find({ user_id: userId })
      .sort({ 'metadata.created_at': -1 })
      .limit(50)
      .toArray()

    // 提取标签和主题
    const tags = new Set<string>()
    const topics = new Map<string, number>()

    recentDocs.forEach((doc: any) => {
      // 收集标签
      if (doc.metadata?.tags) {
        doc.metadata.tags.forEach((tag: string) => tags.add(tag))
      }

      // 统计主题词频
      const words = doc.title.split(/\s+/)
      words.forEach((word: string) => {
        if (word.length > 2) {
          topics.set(word, (topics.get(word) || 0) + 1)
        }
      })
    })

    // 获取最常见的主题
    const sortedTopics = Array.from(topics.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([topic]) => topic)

    res.json({
      interests: Array.from(tags).slice(0, 10),
      recentTopics: sortedTopics,
      documentCount: recentDocs.length,
      sources: [...new Set(recentDocs.map((d: any) => d.source_type))]
    })
  } catch (error) {
    console.error('Profile error:', error)
    res.status(500).json({ error: 'Failed to get profile' })
  }
})

export default router
