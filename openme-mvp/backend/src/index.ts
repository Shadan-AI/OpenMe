import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth'
import queryRoutes from './routes/query'
import saveRoutes from './routes/save'
import profileRoutes from './routes/profile'
import dataSourceRoutes from './routes/dataSources'
import emailConfigRoutes from './routes/emailConfig'
import { errorHandler } from './middleware/errorHandler'
import { tokenScheduler } from './services/tokenScheduler'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Routes
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/query', queryRoutes)
app.use('/api/v1/save', saveRoutes)
app.use('/api/v1/profile', profileRoutes)
app.use('/api/v1/data-sources', dataSourceRoutes)
app.use('/api/v1/email-config', emailConfigRoutes)

// Error handler
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`🚀 OpenMe API Server running on port ${PORT}`)
  console.log(`📍 Health check: http://localhost:${PORT}/health`)
  
  // 启动 token 自动刷新调度器
  tokenScheduler.start()
})

// 优雅关闭
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  tokenScheduler.stop()
  process.exit(0)
})

export default app
