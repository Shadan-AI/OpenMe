import { useState } from 'react'
import { Link } from 'react-router-dom'
import { auth } from '../api'

export default function Settings() {
  const [apiKeyName, setApiKeyName] = useState('')
  const [generatedKey, setGeneratedKey] = useState('')

  const handleGenerateKey = async () => {
    try {
      const { data } = await auth.generateApiKey(apiKeyName)
      setGeneratedKey(data.apiKey)
      setApiKeyName('')
    } catch (err) {
      console.error('Generate key error:', err)
    }
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <h1>设置</h1>
        <nav style={{ display: 'flex', gap: '20px' }}>
          <Link to="/dashboard">搜索</Link>
          <Link to="/data-sources">数据源</Link>
          <Link to="/settings">设置</Link>
        </nav>
      </header>

      <div className="card">
        <h3 style={{ marginBottom: '15px' }}>生成 API Key</h3>
        <p style={{ color: '#666', marginBottom: '15px' }}>
          生成 API Key 用于 MCP 服务器或其他应用访问您的数据
        </p>
        <input
          className="input"
          placeholder="API Key 名称"
          value={apiKeyName}
          onChange={e => setApiKeyName(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleGenerateKey}>
          生成
        </button>

        {generatedKey && (
          <div style={{ marginTop: '20px', padding: '15px', background: '#f0f9ff', borderRadius: '6px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>您的 API Key（请妥善保存）:</p>
            <code style={{ display: 'block', padding: '10px', background: 'white', borderRadius: '4px', wordBreak: 'break-all' }}>
              {generatedKey}
            </code>
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '15px' }}>MCP 配置示例</h3>
        <p style={{ color: '#666', marginBottom: '15px' }}>
          将以下配置添加到您的 MCP 客户端配置文件中
        </p>
        <pre style={{ background: '#f5f5f5', padding: '15px', borderRadius: '6px', overflow: 'auto' }}>
{`{
  "mcpServers": {
    "openme": {
      "command": "node",
      "args": ["/path/to/openme-mcp-server/build/index.js"],
      "env": {
        "OPENME_API_KEY": "your_api_key_here",
        "OPENME_API_URL": "http://localhost:3000/api/v1"
      }
    }
  }
}`}
        </pre>
      </div>
    </div>
  )
}
