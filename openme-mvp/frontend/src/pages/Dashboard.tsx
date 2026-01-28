import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { query } from '../api'

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const navigate = useNavigate()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    
    try {
      const { data } = await query.search(searchQuery)
      setResults(data.results || [])
    } catch (err) {
      console.error('Search error:', err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>OpenMe Dashboard</h1>
        <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/dashboard">搜索</Link>
          <Link to="/data-sources">数据源</Link>
          <Link to="/settings">设置</Link>
          <button className="btn btn-secondary" onClick={handleLogout}>退出</button>
        </nav>
      </header>

      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>搜索个人数据</h2>
        <form onSubmit={handleSearch}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              className="input"
              type="text"
              placeholder="搜索笔记、文档、邮件..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ flex: 1, marginBottom: 0 }}
            />
            <button className="btn btn-primary">搜索</button>
          </div>
        </form>
      </div>

      {results.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: '15px' }}>搜索结果 ({results.length})</h3>
          {results.map((result, idx) => (
            <div key={idx} style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
              <h4>{result.title}</h4>
              <p style={{ color: '#666', fontSize: '14px', margin: '5px 0' }}>
                {result.content.substring(0, 200)}...
              </p>
              <div style={{ fontSize: '12px', color: '#999' }}>
                来源: {result.source_type} | 相关度: {result.score?.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
