import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Logo from './components/Logo'
import HomePage from './pages/HomePage'
import FeaturesPage from './pages/FeaturesPage'
import UseCasesPage from './pages/UseCasesPage'
import IntegrationsPage from './pages/IntegrationsPage'
import DevelopersPage from './pages/DevelopersPage'
import CommunityPage from './pages/CommunityPage'
import ContactPage from './pages/ContactPage'
import GetStartedPage from './pages/GetStartedPage'

const Footer: React.FC = () => {
  return (
    <footer style={{ 
      backgroundColor: 'var(--text-primary)', 
      color: 'white', 
      padding: '3rem 0 1rem' 
    }}>
      <div className="container">
        <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <Logo size="sm" />
            </div>
            <p style={{ color: '#94a3b8', marginBottom: '1rem', fontSize: '0.875rem' }}>
              AI时代的个人信息底座，连接您的数据与智能应用
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://twitter.com/openme_ai" style={{ color: '#94a3b8', fontSize: '1.25rem' }}>🐦</a>
              <a href="https://github.com/openme-ai" style={{ color: '#94a3b8', fontSize: '1.25rem' }}>🐙</a>
              <a href="https://linkedin.com/company/openme-ai" style={{ color: '#94a3b8', fontSize: '1.25rem' }}>💼</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">产品</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
              <a href="/features" style={{ color: '#94a3b8', textDecoration: 'none' }}>功能特性</a>
              <a href="/use-cases" style={{ color: '#94a3b8', textDecoration: 'none' }}>使用场景</a>
              <a href="/integrations" style={{ color: '#94a3b8', textDecoration: 'none' }}>集成生态</a>
              <a href="/pricing" style={{ color: '#94a3b8', textDecoration: 'none' }}>价格方案</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">开发者</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
              <a href="/developers" style={{ color: '#94a3b8', textDecoration: 'none' }}>API 文档</a>
              <a href="/developers/mcp" style={{ color: '#94a3b8', textDecoration: 'none' }}>MCP 指南</a>
              <a href="/community" style={{ color: '#94a3b8', textDecoration: 'none' }}>开发者社区</a>
              <a href="https://github.com/openme-ai" style={{ color: '#94a3b8', textDecoration: 'none' }}>GitHub</a>
            </div>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid #374151', 
          paddingTop: '1rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          fontSize: '0.875rem',
          color: '#94a3b8'
        }}>
          <div>
            © 2024 OpenMe. 保留所有权利。
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="/privacy" style={{ color: '#94a3b8', textDecoration: 'none' }}>隐私政策</a>
            <a href="/terms" style={{ color: '#94a3b8', textDecoration: 'none' }}>服务条款</a>
            <a href="/contact" style={{ color: '#94a3b8', textDecoration: 'none' }}>联系我们</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/use-cases" element={<UseCasesPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/developers" element={<DevelopersPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="/demo" element={<div style={{ paddingTop: '80px', textAlign: 'center', padding: '4rem 1rem' }}>
            <h1 className="text-3xl font-bold mb-4">产品演示</h1>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>演示视频即将发布，敬请期待！</p>
          </div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
