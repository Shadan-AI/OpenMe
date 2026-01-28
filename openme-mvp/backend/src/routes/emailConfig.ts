import { Router } from 'express'
import { EMAIL_PRESETS } from '../connectors/email'

const router = Router()

// 获取常见邮件服务器预设配置
router.get('/presets', (req, res) => {
  res.json({
    presets: EMAIL_PRESETS,
    instructions: {
      gmail: {
        name: 'Gmail',
        steps: [
          '1. 开启 Gmail 的 IMAP 访问（设置 > 转发和 POP/IMAP）',
          '2. 生成应用专用密码（Google 账号 > 安全性 > 应用专用密码）',
          '3. 使用应用专用密码而不是账号密码'
        ],
        host: 'imap.gmail.com',
        port: 993
      },
      outlook: {
        name: 'Outlook/Hotmail',
        steps: [
          '1. 确保启用了 IMAP（设置 > 查看所有 Outlook 设置 > 邮件 > 同步电子邮件）',
          '2. 使用您的 Outlook 账号和密码'
        ],
        host: 'outlook.office365.com',
        port: 993
      },
      qq: {
        name: 'QQ 邮箱',
        steps: [
          '1. 登录 QQ 邮箱网页版',
          '2. 设置 > 账户 > 开启 IMAP/SMTP 服务',
          '3. 生成授权码',
          '4. 使用授权码而不是 QQ 密码'
        ],
        host: 'imap.qq.com',
        port: 993
      },
      '163': {
        name: '163 邮箱',
        steps: [
          '1. 登录 163 邮箱网页版',
          '2. 设置 > POP3/SMTP/IMAP',
          '3. 开启 IMAP 服务',
          '4. 设置客户端授权密码',
          '5. 使用授权密码而不是登录密码'
        ],
        host: 'imap.163.com',
        port: 993
      },
      custom: {
        name: '自定义邮件服务器',
        steps: [
          '1. 联系您的邮件服务提供商获取 IMAP 配置',
          '2. 填写服务器地址、端口、用户名和密码',
          '3. 选择是否启用 TLS/SSL'
        ]
      }
    }
  })
})

// 测试邮件连接
router.post('/test', async (req, res) => {
  try {
    const { host, port, user, password, tls } = req.body

    const { EmailConnector } = await import('../connectors/email')
    const connector = new EmailConnector()

    // 尝试连接
    const imap = await connector.connect({
      host,
      port,
      user,
      password,
      tls
    })

    imap.end()

    res.json({
      success: true,
      message: 'Email connection successful'
    })
  } catch (error: any) {
    console.error('Email test error:', error)
    res.status(400).json({
      success: false,
      error: error.message || 'Connection failed'
    })
  }
})

export default router
