import axios from 'axios'
import { pgPool } from '../db'

interface TokenRefreshConfig {
  refreshToken: string
  clientId?: string
  clientSecret?: string
}

export class TokenRefreshService {
  // 飞书刷新 token
  async refreshFeishu(appId: string, appSecret: string): Promise<string> {
    const response = await axios.post(
      'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal',
      { app_id: appId, app_secret: appSecret }
    )
    return response.data.tenant_access_token
  }

  // 钉钉刷新 token
  async refreshDingTalk(appKey: string, appSecret: string): Promise<string> {
    const response = await axios.post(
      'https://api.dingtalk.com/v1.0/oauth2/accessToken',
      { appKey, appSecret }
    )
    return response.data.accessToken
  }

  // 企业微信刷新 token
  async refreshWeCom(corpId: string, corpSecret: string): Promise<string> {
    const response = await axios.get(
      'https://qyapi.weixin.qq.com/cgi-bin/gettoken',
      { params: { corpid: corpId, corpsecret: corpSecret } }
    )
    return response.data.access_token
  }

  // 百度网盘刷新 token
  async refreshBaiduPan(config: TokenRefreshConfig): Promise<{ accessToken: string; refreshToken: string }> {
    const response = await axios.get('https://openapi.baidu.com/oauth/2.0/token', {
      params: {
        grant_type: 'refresh_token',
        refresh_token: config.refreshToken,
        client_id: config.clientId,
        client_secret: config.clientSecret
      }
    })
    return {
      accessToken: response.data.access_token,
      refreshToken: response.data.refresh_token
    }
  }

  // Notion 刷新 token (如果使用 OAuth)
  async refreshNotion(config: TokenRefreshConfig): Promise<string> {
    const response = await axios.post(
      'https://api.notion.com/v1/oauth/token',
      {
        grant_type: 'refresh_token',
        refresh_token: config.refreshToken
      },
      {
        auth: {
          username: config.clientId!,
          password: config.clientSecret!
        }
      }
    )
    return response.data.access_token
  }

  // GitHub 刷新 token
  async refreshGitHub(config: TokenRefreshConfig): Promise<string> {
    const response = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        grant_type: 'refresh_token',
        refresh_token: config.refreshToken,
        client_id: config.clientId,
        client_secret: config.clientSecret
      },
      { headers: { Accept: 'application/json' } }
    )
    return response.data.access_token
  }

  // 更新数据库中的 token
  async updateToken(sourceId: string, accessToken: string, refreshToken?: string) {
    const credentials: any = { access_token: accessToken }
    if (refreshToken) {
      credentials.refresh_token = refreshToken
    }

    await pgPool.query(
      'UPDATE data_sources SET credentials = credentials || $1::jsonb WHERE id = $2',
      [JSON.stringify(credentials), sourceId]
    )
  }

  // 通用刷新方法
  async refreshToken(sourceId: string, type: string, credentials: any): Promise<string> {
    try {
      let newToken = ''
      let newRefreshToken: string | undefined

      switch (type) {
        case 'feishu':
          newToken = await this.refreshFeishu(credentials.app_id, credentials.app_secret)
          break

        case 'dingtalk':
          newToken = await this.refreshDingTalk(credentials.app_key, credentials.app_secret)
          break

        case 'wecom':
          newToken = await this.refreshWeCom(credentials.corp_id, credentials.corp_secret)
          break

        case 'baidupan':
          const baiduResult = await this.refreshBaiduPan({
            refreshToken: credentials.refresh_token,
            clientId: credentials.client_id,
            clientSecret: credentials.client_secret
          })
          newToken = baiduResult.accessToken
          newRefreshToken = baiduResult.refreshToken
          break

        case 'notion':
          if (credentials.refresh_token) {
            newToken = await this.refreshNotion({
              refreshToken: credentials.refresh_token,
              clientId: credentials.client_id,
              clientSecret: credentials.client_secret
            })
          }
          break

        case 'github':
          if (credentials.refresh_token) {
            newToken = await this.refreshGitHub({
              refreshToken: credentials.refresh_token,
              clientId: credentials.client_id,
              clientSecret: credentials.client_secret
            })
          }
          break

        default:
          throw new Error(`Token refresh not supported for type: ${type}`)
      }

      if (newToken) {
        await this.updateToken(sourceId, newToken, newRefreshToken)
      }

      return newToken
    } catch (error) {
      console.error(`Token refresh failed for ${type}:`, error)
      throw error
    }
  }
}

export const tokenRefreshService = new TokenRefreshService()
