import React from 'react'

const IntegrationsPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">集成生态</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            OpenMe 支持广泛的数据源和 AI 应用集成，构建完整的个人数据生态系统
          </p>
        </div>
      </section>

      {/* Data Sources */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">数据源集成</h2>
          
          <div className="grid grid-2" style={{ gap: '3rem', marginBottom: '3rem' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">📝 笔记和知识管理</h3>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                {[
                  { name: 'Notion', desc: '全功能工作空间', status: '✅ 已支持' },
                  { name: 'Obsidian', desc: '双向链接笔记', status: '✅ 已支持' },
                  { name: 'Roam Research', desc: '网络化思维工具', status: '🔄 开发中' },
                  { name: '语雀', desc: '专业云端知识库', status: '✅ 已支持' },
                  { name: 'Logseq', desc: '本地优先笔记', status: '🔄 开发中' },
                  { name: 'RemNote', desc: '间隔重复笔记', status: '📋 计划中' }
                ].map((item, index) => (
                  <div key={index} className="card" style={{ padding: '1rem' }}>
                    <h4 className="font-bold">{item.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0' }}>
                      {item.desc}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)' }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">📧 通讯和协作</h3>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                {[
                  { name: 'Gmail', desc: '谷歌邮箱服务', status: '✅ 已支持' },
                  { name: 'Outlook', desc: '微软邮箱服务', status: '✅ 已支持' },
                  { name: 'Slack', desc: '团队协作平台', status: '✅ 已支持' },
                  { name: '微信', desc: '即时通讯应用', status: '🔄 开发中' },
                  { name: 'Telegram', desc: '安全通讯工具', status: '✅ 已支持' },
                  { name: 'Discord', desc: '社区交流平台', status: '📋 计划中' }
                ].map((item, index) => (
                  <div key={index} className="card" style={{ padding: '1rem' }}>
                    <h4 className="font-bold">{item.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0' }}>
                      {item.desc}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)' }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">💻 开发和代码</h3>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                {[
                  { name: 'GitHub', desc: '代码托管平台', status: '✅ 已支持' },
                  { name: 'GitLab', desc: 'DevOps 平台', status: '✅ 已支持' },
                  { name: 'Jira', desc: '项目管理工具', status: '🔄 开发中' },
                  { name: 'Linear', desc: '现代项目管理', status: '📋 计划中' }
                ].map((item, index) => (
                  <div key={index} className="card" style={{ padding: '1rem' }}>
                    <h4 className="font-bold">{item.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0' }}>
                      {item.desc}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)' }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">🌐 社交和内容</h3>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                {[
                  { name: 'Twitter/X', desc: '社交媒体平台', status: '✅ 已支持' },
                  { name: '知乎', desc: '知识问答社区', status: '✅ 已支持' },
                  { name: 'LinkedIn', desc: '职业社交网络', status: '🔄 开发中' },
                  { name: 'Medium', desc: '内容发布平台', status: '📋 计划中' }
                ].map((item, index) => (
                  <div key={index} className="card" style={{ padding: '1rem' }}>
                    <h4 className="font-bold">{item.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0' }}>
                      {item.desc}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)' }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Applications */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">AI 应用集成</h2>
          
          <div className="grid grid-3">
            <div className="card">
              <h3 className="text-xl font-bold mb-4">🤖 聊天助手</h3>
              <div style={{ marginBottom: '1rem' }}>
                {[
                  'ChatGPT (OpenAI)',
                  'Claude (Anthropic)', 
                  'Gemini (Google)',
                  'Kimi (月之暗面)',
                  '文心一言 (百度)',
                  '通义千问 (阿里)'
                ].map((app, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '0.5rem 0',
                    borderBottom: index < 5 ? '1px solid var(--border-color)' : 'none'
                  }}>
                    <span>{app}</span>
                    <span style={{ color: 'var(--accent-color)', fontSize: '0.875rem' }}>
                      {index < 3 ? '✅ MCP' : '🔄 开发中'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">💻 代码助手</h3>
              <div style={{ marginBottom: '1rem' }}>
                {[
                  'Cursor',
                  'Continue',
                  'Codeium',
                  'GitHub Copilot',
                  'Kiro CLI',
                  'Windsurf'
                ].map((app, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '0.5rem 0',
                    borderBottom: index < 5 ? '1px solid var(--border-color)' : 'none'
                  }}>
                    <span>{app}</span>
                    <span style={{ color: 'var(--accent-color)', fontSize: '0.875rem' }}>
                      {index < 4 ? '✅ MCP' : '🔄 开发中'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">✍️ 写作工具</h3>
              <div style={{ marginBottom: '1rem' }}>
                {[
                  'Grammarly',
                  'Jasper AI',
                  'Copy.ai',
                  '秘塔写作猫',
                  'Writesonic',
                  'QuillBot'
                ].map((app, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '0.5rem 0',
                    borderBottom: index < 5 ? '1px solid var(--border-color)' : 'none'
                  }}>
                    <span>{app}</span>
                    <span style={{ color: 'var(--accent-color)', fontSize: '0.875rem' }}>
                      {index < 2 ? '✅ API' : '📋 计划中'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MCP Protocol */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">MCP 协议集成</h2>
          <div className="grid grid-2" style={{ gap: '4rem', alignItems: 'center' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">什么是 MCP？</h3>
              <p className="text-lg mb-4" style={{ color: 'var(--text-secondary)' }}>
                Model Context Protocol (MCP) 是由 Anthropic 推出的开放标准协议，
                为 AI 应用提供统一的上下文和工具接入方式。
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  '🔌 标准化的 AI 工具接入',
                  '🔄 实时上下文同步',
                  '🛡️ 安全的数据传输',
                  '⚡ 高性能的协议设计',
                  '🌐 跨平台兼容性',
                  '📖 丰富的开发文档'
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
            <div className="card">
              <h3 className="text-xl font-bold mb-4">OpenMe MCP 服务器配置</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`{
  "mcpServers": {
    "openme": {
      "command": "npx",
      "args": [
        "@openme/mcp-server"
      ],
      "env": {
        "OPENME_API_KEY": "your-api-key",
        "OPENME_USER_ID": "your-user-id"
      }
    }
  }
}`}
              </pre>
              <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <strong>支持的 MCP 功能：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>个人数据查询和搜索</li>
                  <li>知识图谱导航</li>
                  <li>内容生成和保存</li>
                  <li>数据源同步状态</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Benefits */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">集成优势</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
              <h3 className="text-xl font-bold mb-4">即插即用</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                标准化的接入流程，几分钟内完成集成配置
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔄</div>
              <h3 className="text-xl font-bold mb-4">实时同步</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                数据变更实时推送，AI 应用始终获得最新信息
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 className="text-xl font-bold mb-4">安全可控</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                细粒度的权限控制，用户完全掌控数据访问
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Resources */}
      <section className="section">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">开发者资源</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
            丰富的文档和工具，帮助您快速集成 OpenMe
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/developers" className="btn btn-primary">API 文档</a>
            <a href="/developers/mcp" className="btn btn-secondary">MCP 指南</a>
            <a href="/developers/sdk" className="btn btn-secondary">SDK 下载</a>
            <a href="/community" className="btn btn-secondary">开发者社区</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default IntegrationsPage
