import pg from 'pg'
import { MongoClient } from 'mongodb'
import { createClient } from 'redis'
import dotenv from 'dotenv'

dotenv.config()

// PostgreSQL
export const pgPool = new pg.Pool({
  connectionString: process.env.DATABASE_URL
})

// MongoDB
const mongoClient = new MongoClient(process.env.MONGODB_URI!)
await mongoClient.connect()
export const getMongoDb = () => mongoClient.db()

// Redis
export const redisClient = createClient({
  url: process.env.REDIS_URL
})
await redisClient.connect()

console.log('✅ Databases connected')
