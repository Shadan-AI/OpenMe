import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { dataSources } from '../api'

export default function DataSources() {
  const [showAdd, setShowAdd] = useState(false)
  const [type, setType] = useState('notion')
  const [name, setName] = useState('')
  const [accessToken, setAccessToken] = useState('')
  const queryClient = useQueryClient()

  const { data: sources } = useQuery({
    queryKey: ['dataSources'],
    queryFn: async () => {
      const { data } = await dataSources.list()
      return data.dataSources
    }
  })

  const connectMutation = useMutation({
    mutationFn: (data: any) => dataSources.connect(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dataSources'] })
      setShowAdd(false)
      setName('')
      setAccessToken('')
    }
  })

  const syncMutation = useMutation({
    mutationFn: (id: string) => dataSources.sync(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['dataSources'] })
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => dataSources.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['dataSources'] })
  })

  const handleConnect = () => {
    connectMutation.mutate({ type, name, accessToken })
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <h1>数据源管理</h1>
        <nav style={{ display: 'flex', gap: '20px' }}>
          <Link to="/dashboard">搜索</Link>
          <Link to="/data-sources">数据源</Link>
          <Link to="/settings">设置</Link>
        </nav>
      </header>

      <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)} style={{ marginBottom: '20px' }}>
        {showAdd ? '取消' : '+ 连接数据源'}
      </button>

      {showAdd && (
        <div className="card">
          <h3>连接新数据源</h3>
          <select className="input" value={type} onChange={e => setType(e.target.value)}>
            <option value="notion">Notion</option>
            <option value="github">GitHub</option>
            <option value="gmail">Gmail</option>
            <option value="feishu">飞书</option>
            <option value="dingtalk">钉钉</option>
            <option value="wecom">企业微信</option>
            <option value="baidupan">百度网盘</option>
          </select>
          <input
            className="input"
            placeholder="名称"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            className="input"
            placeholder="Access Token"
            value={accessToken}
            onChange={e => setAccessToken(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleConnect}>连接</button>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: '15px' }}>已连接的数据源</h3>
        {sources?.map((source: any) => (
          <div key={source.id} style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4>{source.name}</h4>
              <p style={{ fontSize: '14px', color: '#666' }}>
                类型: {source.type} | 状态: {source.status} | 
                最后同步: {source.last_sync_at ? new Date(source.last_sync_at).toLocaleString() : '未同步'}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                className="btn btn-primary" 
                onClick={() => syncMutation.mutate(source.id)}
                disabled={syncMutation.isPending}
              >
                同步
              </button>
              <button 
                className="btn btn-danger" 
                onClick={() => deleteMutation.mutate(source.id)}
              >
                删除
              </button>
            </div>
          </div>
        ))}
        {!sources?.length && <p style={{ color: '#999' }}>暂无数据源</p>}
      </div>
    </div>
  )
}
