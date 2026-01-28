import Imap from 'imap'
import { simpleParser } from 'mailparser'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export interface EmailConfig {
  host: string
  port: number
  user: string
  password: string
  tls?: boolean
}

export class EmailConnector {
  async connect(config: EmailConfig) {
    return new Promise<Imap>((resolve, reject) => {
      const imap = new Imap({
        user: config.user,
        password: config.password,
        host: config.host,
        port: config.port,
        tls: config.tls !== false,
        tlsOptions: { rejectUnauthorized: false }
      })

      imap.once('ready', () => resolve(imap))
      imap.once('error', reject)
      imap.connect()
    })
  }

  async syncData(userId: string, sourceId: string, config: EmailConfig) {
    let imap: Imap | null = null

    try {
      imap = await this.connect(config)
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 打开收件箱
      await this.openBox(imap, 'INBOX')

      // 获取最近的邮件（最多100封）
      const messages = await this.fetchMessages(imap, 100)

      let syncedCount = 0

      for (const message of messages) {
        try {
          const parsed = await simpleParser(message.body)

          // 提取邮件内容
          const content = this.extractEmailContent(parsed)
          const title = parsed.subject || 'No Subject'

          // 保存到数据库
          await collection.updateOne(
            { user_id: userId, 'metadata.email_id': message.uid },
            {
              $set: {
                id: uuidv4(),
                user_id: userId,
                source_id: sourceId,
                source_type: 'email',
                title,
                content,
                metadata: {
                  email_id: message.uid,
                  from: parsed.from?.text || '',
                  to: parsed.to?.text || '',
                  date: parsed.date || new Date(),
                  created_at: parsed.date || new Date(),
                  updated_at: new Date(),
                  tags: this.extractTags(parsed)
                }
              }
            },
            { upsert: true }
          )

          syncedCount++
        } catch (error) {
          console.error(`Failed to sync email ${message.uid}:`, error)
        }
      }

      // 更新同步时间
      await pgPool.query(
        'UPDATE data_sources SET last_sync_at = NOW(), status = $1 WHERE id = $2',
        ['connected', sourceId]
      )

      return { syncedCount }
    } catch (error) {
      console.error('Email sync error:', error)
      await pgPool.query(
        'UPDATE data_sources SET status = $1 WHERE id = $2',
        ['error', sourceId]
      )
      throw error
    } finally {
      if (imap) {
        imap.end()
      }
    }
  }

  async save(userId: string, content: any, folder?: string) {
    // Email 通常不支持直接保存，这里可以实现发送邮件
    console.log('Email save not implemented:', { userId, folder })
    return { success: true }
  }

  private openBox(imap: Imap, boxName: string): Promise<any> {
    return new Promise((resolve, reject) => {
      imap.openBox(boxName, true, (err, box) => {
        if (err) reject(err)
        else resolve(box)
      })
    })
  }

  private fetchMessages(imap: Imap, limit: number): Promise<Array<{ uid: string; body: Buffer }>> {
    return new Promise((resolve, reject) => {
      imap.search(['ALL'], (err, results) => {
        if (err) {
          reject(err)
          return
        }

        if (!results || results.length === 0) {
          resolve([])
          return
        }

        // 只获取最近的邮件
        const uids = results.slice(-limit)
        const messages: Array<{ uid: string; body: Buffer }> = []

        const fetch = imap.fetch(uids, {
          bodies: '',
          struct: true
        })

        fetch.on('message', (msg, seqno) => {
          let uid = ''
          const chunks: Buffer[] = []

          msg.on('body', (stream) => {
            stream.on('data', (chunk) => {
              chunks.push(chunk)
            })
          })

          msg.once('attributes', (attrs) => {
            uid = attrs.uid.toString()
          })

          msg.once('end', () => {
            messages.push({
              uid,
              body: Buffer.concat(chunks)
            })
          })
        })

        fetch.once('error', reject)
        fetch.once('end', () => resolve(messages))
      })
    })
  }

  private extractEmailContent(parsed: any): string {
    const parts: string[] = []

    if (parsed.text) {
      parts.push(parsed.text)
    } else if (parsed.html) {
      // 简单的 HTML 转文本
      const text = parsed.html
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
      parts.push(text)
    }

    return parts.join('\n').substring(0, 10000) // 限制长度
  }

  private extractTags(parsed: any): string[] {
    const tags: string[] = ['email']

    // 根据发件人添加标签
    if (parsed.from?.text) {
      const domain = parsed.from.text.match(/@([^>]+)/)?.[1]
      if (domain) {
        tags.push(domain.split('.')[0])
      }
    }

    return tags
  }
}

// 预设的常见邮件服务器配置
export const EMAIL_PRESETS = {
  gmail: {
    host: 'imap.gmail.com',
    port: 993,
    tls: true
  },
  outlook: {
    host: 'outlook.office365.com',
    port: 993,
    tls: true
  },
  yahoo: {
    host: 'imap.mail.yahoo.com',
    port: 993,
    tls: true
  },
  qq: {
    host: 'imap.qq.com',
    port: 993,
    tls: true
  },
  '163': {
    host: 'imap.163.com',
    port: 993,
    tls: true
  }
}
