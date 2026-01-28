import React, { useState } from 'react'

const GetStartedPage: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState('claude')

  const mcpConfigs = {
    claude: {
      name: 'Claude Desktop',
      icon: '🤖',
      configFile: '~/.config/claude/claude_desktop_config.json',
      config: `{
  "mcpServers": {
    "openme": {
      "command": "npx",
      "args": ["-y", "@openme/mcp-server"],
      "env": {
        "OPENME_API_KEY": "your-api-key-here",
        "OPENME_USER_ID": "your-user-id"
      }
    }
  }
}`,
      steps: [
        '注册 OpenMe 账号并获取 API Key',
        '找到 Claude Desktop 配置文件',
        '添加 OpenMe MCP 服务器配置',
        '重启 Claude Desktop 应用',
        '在对话中使用 OpenMe 工具'
      ]
    },
    cursor: {
      name: 'Cursor',
      icon: '💻',
      configFile: '~/.cursor/mcp_config.json',
      config: `{
  "mcpServers": {
    "openme": {
      "command": "npx",
      "args": ["-y", "@openme/mcp-server"],
      "env": {
        "OPENME_API_KEY": "your-api-key-here",
        "OPENME_USER_ID": "your-user-id"
      }
    }
  }
}`,
      steps: [
        '在 Cursor 设置中找到 MCP 配置',
        '添加 OpenMe MCP 服务器',
        '输入您的 API Key 和 User ID',
        '保存配置并重启 Cursor',
        '在 AI 对话中访问个人数据'
      ]
    },
    continue: {
      name: 'Continue',
      icon: '🔄',
      configFile: '~/.continue/config.json',
      config: `{
  "mcpServers": [
    {
      "name": "openme",
      "command": "npx",
      "args": ["-y", "@openme/mcp-server"],
      "env": {
        "OPENME_API_KEY": "your-api-key-here",
        "OPENME_USER_ID": "your-user-id"
      }
    }
  ]
}`,
      steps: [
        '打开 Continue 扩展设置',
        '导航到 MCP 服务器配置',
        '添加 OpenMe 服务器配置',
        '填入认证信息',
        '开始使用个性化 AI 编程助手'
      ]
    },
    kiro: {
      name: 'Kiro CLI',
      icon: '⚡',
      configFile: '~/.kiro/settings/lsp.json 或项目根目录/.kiro/settings/lsp.json',
      config: `{
  "mcpServers": {
    "openme": {
      "command": "npx",
      "args": ["-y", "@openme/mcp-server"],
      "env": {
        "OPENME_API_KEY": "your-api-key-here",
        "OPENME_USER_ID": "your-user-id"
      }
    }
  }
}`,
      steps: [
        '在项目中运行 kiro-cli',
        '创建或编辑 MCP 配置文件',
        '添加 OpenMe 服务器配置',
        '在对话中使用 @openme 调用工具',
        '享受个性化的 CLI AI 体验'
      ]
    },
    codeium: {
      name: 'Codeium',
      icon: '🚀',
      configFile: '~/.codeium/config.json',
      config: `{
  "mcp": {
    "servers": {
      "openme": {
        "command": "npx",
        "args": ["-y", "@openme/mcp-server"],
        "env": {
          "OPENME_API_KEY": "your-api-key-here",
          "OPENME_USER_ID": "your-user-id"
        }
      }
    }
  }
}`,
      steps: [
        '打开 Codeium 设置面板',
        '找到 MCP 集成选项',
        '配置 OpenMe 服务器',
        '验证连接状态',
        '在代码补全中使用个人上下文'
      ]
    }
  }

  const currentConfig = mcpConfigs[selectedApp as keyof typeof mcpConfigs]

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">开始使用 OpenMe</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            通过 MCP 协议将 OpenMe 接入您喜爱的 AI 应用，让 AI 真正了解您
          </p>
        </div>
      </section>

      {/* Quick Steps */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">三步快速接入</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>1️⃣</div>
              <h3 className="text-xl font-bold mb-4">注册账号</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                访问 OpenMe 官网注册账号，连接您的数据源
              </p>
              <a href="https://app.openme.ai/signup" className="btn btn-primary" style={{ fontSize: '0.875rem' }}>
                立即注册
              </a>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>2️⃣</div>
              <h3 className="text-xl font-bold mb-4">获取 API Key</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                在控制台生成 API Key 和 User ID
              </p>
              <a href="https://app.openme.ai/settings/api" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
                获取密钥
              </a>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>3️⃣</div>
              <h3 className="text-xl font-bold mb-4">配置 MCP</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                在 AI 应用中添加 OpenMe MCP 配置
              </p>
              <button 
                onClick={() => document.getElementById('config-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-secondary" 
                style={{ fontSize: '0.875rem' }}
              >
                查看配置
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MCP Configuration */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }} id="config-section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">MCP 配置指南</h2>
          
          {/* App Selector */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '3rem'
          }}>
            {Object.entries(mcpConfigs).map(([key, app]) => (
              <button
                key={key}
                onClick={() => setSelectedApp(key)}
                className="card"
                style={{
                  padding: '1rem 1.5rem',
                  cursor: 'pointer',
                  border: selectedApp === key ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                  backgroundColor: selectedApp === key ? 'var(--bg-primary)' : 'transparent',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{app.icon}</div>
                <div style={{ fontWeight: 'bold' }}>{app.name}</div>
              </button>
            ))}
          </div>

          {/* Configuration Details */}
          <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">配置步骤</h3>
              <div style={{ marginBottom: '2rem' }}>
                {currentConfig.steps.map((step, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'start', 
                    marginBottom: '1rem',
                    padding: '1rem',
                    backgroundColor: 'var(--bg-primary)',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border-color)'
                  }}>
                    <div style={{ 
                      width: '2rem', 
                      height: '2rem', 
                      borderRadius: '50%', 
                      backgroundColor: 'var(--primary-color)', 
                      color: 'white', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      marginRight: '1rem',
                      fontSize: '0.875rem',
                      fontWeight: 'bold',
                      flexShrink: 0
                    }}>
                      {index + 1}
                    </div>
                    <span style={{ paddingTop: '0.25rem' }}>{step}</span>
                  </div>
                ))}
              </div>

              <div className="card" style={{ backgroundColor: 'var(--bg-accent)' }}>
                <h4 className="font-bold mb-2">📁 配置文件位置</h4>
                <code style={{ 
                  display: 'block',
                  padding: '0.5rem',
                  backgroundColor: 'var(--bg-primary)',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.875rem',
                  wordBreak: 'break-all'
                }}>
                  {currentConfig.configFile}
                </code>
              </div>
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className="text-xl font-bold">配置文件内容</h3>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(currentConfig.config)
                    alert('配置已复制到剪贴板！')
                  }}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                >
                  📋 复制配置
                </button>
              </div>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1.5rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem',
                lineHeight: '1.6'
              }}>
                {currentConfig.config}
              </pre>
              <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <strong>⚠️ 注意：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>将 <code>your-api-key-here</code> 替换为您的实际 API Key</li>
                  <li>将 <code>your-user-id</code> 替换为您的 User ID</li>
                  <li>配置后需要重启应用才能生效</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Tools */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">可用工具</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="text-lg font-bold mb-2">🔍 search_personal_data</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                搜索个人笔记、文档、邮件等数据
              </p>
              <code style={{ 
                display: 'block',
                padding: '0.5rem',
                backgroundColor: 'var(--bg-accent)',
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem'
              }}>
                query, sources, limit
              </code>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">📊 get_context</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                获取特定主题的个人上下文信息
              </p>
              <code style={{ 
                display: 'block',
                padding: '0.5rem',
                backgroundColor: 'var(--bg-accent)',
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem'
              }}>
                topic, timeRange, maxTokens
              </code>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">💾 save_content</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                保存 AI 生成的内容到个人知识库
              </p>
              <code style={{ 
                display: 'block',
                padding: '0.5rem',
                backgroundColor: 'var(--bg-accent)',
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem'
              }}>
                content, metadata, target
              </code>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">📚 list_sources</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                查看已连接的数据源列表
              </p>
              <code style={{ 
                display: 'block',
                padding: '0.5rem',
                backgroundColor: 'var(--bg-accent)',
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem'
              }}>
                无参数
              </code>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">🕸️ get_knowledge_graph</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                获取个人知识图谱和关联信息
              </p>
              <code style={{ 
                display: 'block',
                padding: '0.5rem',
                backgroundColor: 'var(--bg-accent)',
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem'
              }}>
                entity, depth
              </code>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">🔄 sync_sources</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                手动触发数据源同步
              </p>
              <code style={{ 
                display: 'block',
                padding: '0.5rem',
                backgroundColor: 'var(--bg-accent)',
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem'
              }}>
                sources[]
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">常见问题</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3 className="text-lg font-bold mb-2">❓ MCP 服务器无法连接</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <strong>解决方案：</strong>
              </p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', paddingLeft: '1rem', marginTop: '0.5rem' }}>
                <li>检查 API Key 和 User ID 是否正确</li>
                <li>确认已安装 Node.js 和 npm</li>
                <li>尝试手动运行：<code>npx @openme/mcp-server</code></li>
                <li>查看应用日志获取详细错误信息</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">❓ 工具调用失败</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <strong>解决方案：</strong>
              </p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', paddingLeft: '1rem', marginTop: '0.5rem' }}>
                <li>确认已连接至少一个数据源</li>
                <li>检查数据源同步状态</li>
                <li>验证 API 权限设置</li>
                <li>联系技术支持获取帮助</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">❓ 配置文件找不到</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <strong>解决方案：</strong>
              </p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', paddingLeft: '1rem', marginTop: '0.5rem' }}>
                <li>手动创建配置文件目录</li>
                <li>确认使用正确的操作系统路径</li>
                <li>Windows 用户使用：<code>%APPDATA%</code></li>
                <li>参考应用官方文档确认路径</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">❓ 需要更多帮助</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                我们提供多种支持渠道：
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href="/developers" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
                  📖 开发者文档
                </a>
                <a href="/community" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
                  💬 社区讨论
                </a>
                <a href="/contact" className="btn btn-secondary" style={{ fontSize: '0.875rem' }}>
                  📧 联系支持
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GetStartedPage
