import React from 'react'

const FeaturesPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">功能特性</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            OpenMe 提供全面的个人数据管理和 AI 增强功能
          </p>
        </div>
      </section>

      {/* Core Features */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="text-3xl font-bold mb-4">统一数据接入</h2>
              <p className="text-lg mb-4" style={{ color: 'var(--text-secondary)' }}>
                通过标准化 API 接口，OpenMe 可以连接您的各种个人数据源：
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  '📝 笔记应用 (Notion, Obsidian, Roam Research)',
                  '📧 邮件系统 (Gmail, Outlook, 企业邮箱)',
                  '💬 即时通讯 (微信, Telegram, Slack)',
                  '📚 知识库 (Confluence, GitBook, 语雀)',
                  '🔗 社交媒体 (Twitter, 知乎, LinkedIn)',
                  '💻 开发工具 (GitHub, GitLab, Jira)'
                ].map((item, index) => (
                  <li key={index} style={{ 
                    padding: '0.5rem 0', 
                    fontSize: '1.125rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-4">API 集成示例</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`// 连接 Notion 数据源
const notionSource = await openme.connect({
  type: 'notion',
  apiKey: 'your-api-key',
  databases: ['notes', 'tasks', 'projects']
})

// 同步数据到 OpenMe
await openme.sync(notionSource)`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* MCP Integration */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div className="card">
              <h3 className="text-xl font-bold mb-4">MCP 协议集成</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-primary)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem',
                border: '1px solid var(--border-color)'
              }}>
{`// OpenMe MCP Server 配置
{
  "mcpServers": {
    "openme": {
      "command": "openme-mcp-server",
      "args": ["--config", "~/.openme/config.json"]
    }
  }
}`}
              </pre>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">AI 应用增强</h2>
              <p className="text-lg mb-4" style={{ color: 'var(--text-secondary)' }}>
                通过 Model Context Protocol (MCP) 协议，OpenMe 可以为各种 AI 应用提供个人上下文：
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  '🤖 聊天助手获得个人背景信息',
                  '💻 代码助手了解项目历史和偏好',
                  '✍️ 写作助手参考个人知识库',
                  '📊 分析工具访问个人数据集',
                  '🎯 推荐系统基于个人兴趣',
                  '🔍 搜索引擎提供个性化结果'
                ].map((item, index) => (
                  <li key={index} style={{ 
                    padding: '0.5rem 0', 
                    fontSize: '1.125rem'
                  }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Data Flow */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">双向数据流</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📥</div>
              <h3 className="text-xl font-bold mb-4">数据输入</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                从各种数据源自动同步和整理个人信息
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
              <h3 className="text-xl font-bold mb-4">AI 处理</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                AI 应用基于个人数据生成个性化内容
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📤</div>
              <h3 className="text-xl font-bold mb-4">成果回流</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                AI 生成的内容自动保存到个人知识库
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">高级功能</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3 className="text-xl font-bold mb-4">🔍 智能搜索</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                跨数据源的语义搜索，快速找到相关信息
              </p>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                <li>自然语言查询</li>
                <li>向量化语义匹配</li>
                <li>时间线和关联分析</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-4">🏷️ 自动标签</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                AI 驱动的内容分类和标签管理
              </p>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                <li>主题自动识别</li>
                <li>情感和意图分析</li>
                <li>个性化分类体系</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-4">📊 数据洞察</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                个人数据的深度分析和可视化
              </p>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                <li>行为模式分析</li>
                <li>知识图谱构建</li>
                <li>趋势和预测</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-4">🔄 实时同步</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                多设备、多平台的实时数据同步
              </p>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                <li>增量同步机制</li>
                <li>冲突自动解决</li>
                <li>离线数据缓存</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FeaturesPage
