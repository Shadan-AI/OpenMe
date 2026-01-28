import React from 'react'

const DevelopersPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">开发者中心</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 2rem' }}>
            为开发者提供完整的 OpenMe 集成解决方案和技术文档
          </p>
          <div style={{ 
            display: 'inline-block',
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
            borderRadius: 'var(--radius)',
            color: 'white',
            marginBottom: '1rem'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚀</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>OpenMe Connect Protocol (OCP)</div>
            <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>像"联网搜索"一样简单的个人数据连接协议</div>
          </div>
        </div>
      </section>

      {/* OCP Protocol Highlight */}
      <section className="section">
        <div className="container">
          <div className="card" style={{ 
            background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
            border: '2px solid var(--primary-color)',
            padding: '3rem'
          }}>
            <h2 className="text-3xl font-bold text-center mb-4">🌟 革命性创新：OCP 协议</h2>
            <p className="text-lg text-center mb-6" style={{ color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 2rem' }}>
              OpenMe Connect Protocol (OCP) 是一个开放、安全、易用的协议标准，让任何 AI 应用都能像"联网搜索"一样简单地接入用户的个人数据。
            </p>
            
            <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
              <div className="text-center">
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔌</div>
                <h3 className="font-bold mb-2">简单如开关</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  一键开启/关闭，用户完全控制
                </p>
              </div>
              <div className="text-center">
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔄</div>
                <h3 className="font-bold mb-2">双向数据流</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  支持查询和回传，完整闭环
                </p>
              </div>
              <div className="text-center">
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🛡️</div>
                <h3 className="font-bold mb-2">安全可控</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  端到端加密，零知识架构
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <a 
                href="https://github.com/openme-ai/ocp-protocol" 
                className="btn btn-primary" 
                style={{ marginRight: '1rem' }}
              >
                📖 查看协议文档
              </a>
              <a href="#quick-start" className="btn btn-secondary">
                ⚡ 5分钟快速接入
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">快速开始</h2>
          <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">5分钟集成 OpenMe</h3>
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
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
                    fontWeight: 'bold'
                  }}>1</div>
                  <span>注册 OpenMe 开发者账号</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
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
                    fontWeight: 'bold'
                  }}>2</div>
                  <span>获取 API 密钥和配置信息</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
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
                    fontWeight: 'bold'
                  }}>3</div>
                  <span>安装 SDK 或配置 MCP 服务器</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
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
                    fontWeight: 'bold'
                  }}>4</div>
                  <span>开始调用 API 获取个人数据</span>
                </div>
              </div>
              <a href="#api-docs" className="btn btn-primary">查看详细文档</a>
            </div>
            <div className="card">
              <h4 className="text-lg font-bold mb-4">示例代码</h4>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`// 安装 OpenMe SDK
npm install @openme/sdk

// 初始化客户端
import { OpenMeClient } from '@openme/sdk'

const client = new OpenMeClient({
  apiKey: 'your-api-key',
  userId: 'user-id'
})

// 搜索用户笔记
const notes = await client.search({
  query: '项目计划',
  sources: ['notion', 'obsidian'],
  limit: 10
})

// 获取用户上下文
const context = await client.getContext({
  topic: 'AI 开发',
  timeRange: '30d'
})`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* API Documentation */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }} id="api-docs">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">API 文档</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="text-xl font-bold mb-4">🔍 搜索 API</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                跨数据源的智能搜索功能
              </p>
              <div style={{ fontSize: '0.875rem' }}>
                <strong>端点：</strong> <code>POST /api/v1/search</code><br/>
                <strong>功能：</strong> 语义搜索、关键词匹配、时间筛选
              </div>
              <a href="/docs/search-api" style={{ 
                color: 'var(--primary-color)', 
                textDecoration: 'none',
                fontSize: '0.875rem',
                marginTop: '1rem',
                display: 'inline-block'
              }}>
                查看详情 →
              </a>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">📊 上下文 API</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                获取用户个性化上下文信息
              </p>
              <div style={{ fontSize: '0.875rem' }}>
                <strong>端点：</strong> <code>GET /api/v1/context</code><br/>
                <strong>功能：</strong> 主题相关内容、用户偏好、历史行为
              </div>
              <a href="/docs/context-api" style={{ 
                color: 'var(--primary-color)', 
                textDecoration: 'none',
                fontSize: '0.875rem',
                marginTop: '1rem',
                display: 'inline-block'
              }}>
                查看详情 →
              </a>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">💾 存储 API</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                保存 AI 生成的内容到用户数据库
              </p>
              <div style={{ fontSize: '0.875rem' }}>
                <strong>端点：</strong> <code>POST /api/v1/store</code><br/>
                <strong>功能：</strong> 内容保存、自动分类、关联标签
              </div>
              <a href="/docs/storage-api" style={{ 
                color: 'var(--primary-color)', 
                textDecoration: 'none',
                fontSize: '0.875rem',
                marginTop: '1rem',
                display: 'inline-block'
              }}>
                查看详情 →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MCP Integration */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">MCP 集成指南</h2>
          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">MCP 服务器配置</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                OpenMe 提供标准的 MCP 服务器，支持主流 AI 应用的即插即用集成。
              </p>
              
              <h4 className="text-lg font-bold mb-2">支持的 AI 应用</h4>
              <div style={{ marginBottom: '2rem' }}>
                {[
                  { name: 'Claude Desktop', status: '✅ 原生支持' },
                  { name: 'Cursor', status: '✅ 原生支持' },
                  { name: 'Continue', status: '✅ 原生支持' },
                  { name: 'Kiro CLI', status: '✅ 原生支持' },
                  { name: 'Codeium', status: '🔄 开发中' },
                  { name: 'Windsurf', status: '🔄 开发中' }
                ].map((app, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '0.5rem 0',
                    borderBottom: index < 5 ? '1px solid var(--border-color)' : 'none'
                  }}>
                    <span>{app.name}</span>
                    <span style={{ 
                      fontSize: '0.875rem',
                      color: app.status.includes('✅') ? 'var(--accent-color)' : 'var(--text-secondary)'
                    }}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h4 className="text-lg font-bold mb-4">Claude Desktop 配置示例</h4>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem',
                marginBottom: '1rem'
              }}>
{`// ~/.config/claude/claude_desktop_config.json
{
  "mcpServers": {
    "openme": {
      "command": "npx",
      "args": ["@openme/mcp-server"],
      "env": {
        "OPENME_API_KEY": "your-api-key",
        "OPENME_USER_ID": "your-user-id",
        "OPENME_ENDPOINT": "https://api.openme.ai"
      }
    }
  }
}`}
              </pre>
              
              <h4 className="text-lg font-bold mb-2">可用工具</h4>
              <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                <li>search_personal_data - 搜索个人数据</li>
                <li>get_context - 获取主题相关上下文</li>
                <li>save_content - 保存生成的内容</li>
                <li>list_sources - 查看已连接的数据源</li>
                <li>get_knowledge_graph - 获取知识图谱</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SDKs and Tools */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">SDK 和工具</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="text-xl font-bold mb-4">JavaScript/TypeScript</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-primary)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem',
                marginBottom: '1rem',
                border: '1px solid var(--border-color)'
              }}>
{`npm install @openme/sdk

import { OpenMeClient } from '@openme/sdk'`}
              </pre>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <strong>特性：</strong> TypeScript 支持、Promise/async-await、自动重试
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">Python</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-primary)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem',
                marginBottom: '1rem',
                border: '1px solid var(--border-color)'
              }}>
{`pip install openme-sdk

from openme import OpenMeClient`}
              </pre>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <strong>特性：</strong> 异步支持、Pandas 集成、Jupyter 友好
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">Go</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-primary)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                fontSize: '0.75rem',
                marginBottom: '1rem',
                border: '1px solid var(--border-color)'
              }}>
{`go get github.com/openme/go-sdk

import "github.com/openme/go-sdk"`}
              </pre>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <strong>特性：</strong> 高性能、并发安全、零依赖
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">代码示例</h2>
          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div className="card">
              <h3 className="text-lg font-bold mb-4">智能搜索示例</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`// 搜索与 AI 相关的个人笔记
const results = await client.search({
  query: 'AI 项目开发经验',
  sources: ['notion', 'obsidian', 'github'],
  filters: {
    dateRange: {
      start: '2024-01-01',
      end: '2024-12-31'
    },
    contentType: ['note', 'commit', 'issue']
  },
  limit: 20
})

// 处理搜索结果
results.forEach(item => {
  console.log(\`来源: \${item.source}\`)
  console.log(\`标题: \${item.title}\`)
  console.log(\`摘要: \${item.summary}\`)
  console.log(\`相关度: \${item.relevance}\`)
})`}
              </pre>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4">上下文获取示例</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`// 获取用户在特定主题的背景信息
const context = await client.getContext({
  topic: 'React 开发',
  includeTypes: [
    'projects',
    'learning_notes', 
    'code_snippets',
    'discussions'
  ],
  timeWeight: 'recent', // 更重视最近的内容
  maxTokens: 4000
})

// 将上下文传递给 AI 模型
const aiResponse = await aiModel.generate({
  prompt: userQuestion,
  context: context.summary,
  personalData: context.relevantItems
})`}
              </pre>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4">内容保存示例</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`// 保存 AI 生成的内容到用户知识库
const savedContent = await client.store({
  content: aiGeneratedText,
  metadata: {
    type: 'ai_generated',
    source: 'chatgpt',
    topic: 'React 最佳实践',
    tags: ['react', 'frontend', 'best-practices']
  },
  targetSource: 'notion', // 保存到 Notion
  autoClassify: true // 自动分类和标签
})

console.log(\`内容已保存: \${savedContent.id}\`)
console.log(\`保存位置: \${savedContent.url}\`)`}
              </pre>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4">实时同步示例</h3>
              <pre style={{ 
                backgroundColor: 'var(--bg-accent)', 
                padding: '1rem', 
                borderRadius: 'var(--radius)',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`// 监听数据源变更
client.onDataChange((event) => {
  console.log(\`数据源 \${event.source} 有更新\`)
  console.log(\`变更类型: \${event.type}\`) // create, update, delete
  console.log(\`影响项目: \${event.items.length}\`)
  
  // 触发 AI 应用重新获取上下文
  refreshAIContext(event.affectedTopics)
})

// 手动触发同步
await client.syncDataSources(['notion', 'github'])
console.log('数据同步完成')`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Resources */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">开发者资源</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
            完整的开发支持和社区资源
          </p>
          <div className="grid grid-2" style={{ gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <div className="card">
              <h3 className="text-lg font-bold mb-4">📚 文档和教程</h3>
              <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/docs/api" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    API 参考文档
                  </a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/docs/mcp" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    MCP 集成指南
                  </a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/docs/tutorials" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    入门教程
                  </a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/docs/examples" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    示例项目
                  </a>
                </li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold mb-4">🤝 社区和支持</h3>
              <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/community/discord" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    Discord 开发者社区
                  </a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/community/github" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    GitHub 讨论区
                  </a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/support" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    技术支持
                  </a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="/community/blog" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                    开发者博客
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DevelopersPage
