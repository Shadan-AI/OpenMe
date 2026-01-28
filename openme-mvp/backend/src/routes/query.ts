import { Router } from 'express'
import { authenticate } from '../middleware/auth'
import { getMongoDb } from '../db'
import { QueryRequest, QueryResult } from '../types'

const router = Router()

// 查询个人数据
router.post('/', authenticate, async (req, res) => {
  try {
    const { query, sources, limit = 10 }: QueryRequest = req.body
    const userId = (req as any).user.userId

    const db = getMongoDb()
    const collection = db.collection('documents')

    // 构建查询条件
    const filter: any = {
      user_id: userId,
      $text: { $search: query }
    }

    if (sources && sources.length > 0) {
      filter.source_type = { $in: sources }
    }

    // 执行查询
    const documents = await collection
      .find(filter, {
        score: { $meta: 'textScore' }
      })
      .sort({ score: { $meta: 'textScore' } })
      .limit(limit)
      .toArray()

    // 格式化结果
    const results: QueryResult[] = documents.map((doc: any) => ({
      id: doc.id,
      source: doc.source_type,
      title: doc.title,
      content: doc.content.substring(0, 500), // 截取前500字符
      relevance: doc.score || 0,
      metadata: doc.metadata
    }))

    res.json({
      results,
      total: results.length,
      query
    })
  } catch (error) {
    console.error('Query error:', error)
    res.status(500).json({ error: 'Query failed' })
  }
})

export default router
