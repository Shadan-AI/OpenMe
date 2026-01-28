import { Octokit } from '@octokit/rest'
import { getMongoDb, pgPool } from '../db'
import { v4 as uuidv4 } from 'uuid'

export class GitHubConnector {
  async connect(accessToken: string) {
    return new Octokit({ auth: accessToken })
  }

  async syncData(userId: string, sourceId: string, accessToken: string) {
    try {
      const octokit = await this.connect(accessToken)
      const db = getMongoDb()
      const collection = db.collection('documents')

      // 获取用户的仓库
      const { data: repos } = await octokit.repos.listForAuthenticatedUser({
        per_page: 50,
        sort: 'updated'
      })

      let syncedCount = 0

      for (const repo of repos) {
        try {
          // 获取 README
          let readme = ''
          try {
            const { data } = await octokit.repos.getReadme({
              owner: repo.owner.login,
              repo: repo.name
            })
            readme = Buffer.from(data.content, 'base64').toString('utf-8')
          } catch (error) {
            // README 不存在
          }

          // 保存仓库信息
          await collection.updateOne(
            { user_id: userId, 'metadata.github_repo_id': repo.id },
            {
              $set: {
                id: uuidv4(),
                user_id: userId,
                source_id: sourceId,
                source_type: 'github',
                title: `${repo.owner.login}/${repo.name}`,
                content: `${repo.description || ''}\n\n${readme}`,
                metadata: {
                  github_repo_id: repo.id,
                  url: repo.html_url,
                  language: repo.language,
                  stars: repo.stargazers_count,
                  created_at: new Date(repo.created_at),
                  updated_at: new Date(repo.updated_at),
                  tags: [repo.language].filter(Boolean)
                }
              }
            },
            { upsert: true }
          )

          syncedCount++
        } catch (error) {
          console.error(`Failed to sync repo ${repo.name}:`, error)
        }
      }

      // 更新同步时间
      await pgPool.query(
        'UPDATE data_sources SET last_sync_at = NOW(), status = $1 WHERE id = $2',
        ['connected', sourceId]
      )

      return { syncedCount }
    } catch (error) {
      console.error('GitHub sync error:', error)
      await pgPool.query(
        'UPDATE data_sources SET status = $1 WHERE id = $2',
        ['error', sourceId]
      )
      throw error
    }
  }

  async save(userId: string, content: any, folder?: string) {
    // 实现保存到 GitHub 的逻辑（如创建 Gist）
    console.log('Saving to GitHub:', { userId, folder })
    return { success: true }
  }
}
