export interface User {
  id: string
  email: string
  password: string
  created_at: Date
}

export interface ApiKey {
  id: string
  user_id: string
  key: string
  name: string
  created_at: Date
  last_used_at: Date | null
}

export interface DataSource {
  id: string
  user_id: string
  type: 'notion' | 'github' | 'gmail' | 'email' | 'outlook' | 'feishu' | 'dingtalk' | 'wecom' | 'baidupan' | 'obsidian'
  name: string
  credentials: {
    access_token?: string
    refresh_token?: string
    email_config?: {
      host: string
      port: number
      user: string
      password: string
      tls?: boolean
    }
  }
  status: 'connected' | 'disconnected' | 'error'
  last_sync_at: Date | null
  created_at: Date
}

export interface Document {
  id: string
  user_id: string
  source_id: string
  source_type: string
  title: string
  content: string
  metadata: {
    tags: string[]
    created_at: Date
    updated_at: Date
    url?: string
    [key: string]: any
  }
}

export interface QueryRequest {
  query: string
  sources?: string[]
  limit?: number
}

export interface QueryResult {
  id: string
  source: string
  title: string
  content: string
  relevance: number
  metadata: any
}

export interface SaveRequest {
  content: {
    type: 'text' | 'image' | 'file' | 'code'
    data: string
    metadata?: {
      title?: string
      tags?: string[]
      [key: string]: any
    }
  }
  target: {
    destination: string
    folder?: string
  }
}
