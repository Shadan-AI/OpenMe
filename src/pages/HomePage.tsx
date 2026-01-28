import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'

const HomePage: React.FC = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-accent) 100%)',
        textAlign: 'center',
        padding: '6rem 0'
      }}>
        <div className="container">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '2rem' 
          }}>
            <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-bold mb-4" style={{ 
            color: 'var(--text-primary)',
            marginBottom: '1.5rem'
          }}>
            AI时代的个人信息底座
          </h1>
          <p className="text-xl mb-8" style={{ 
            color: 'var(--text-secondary)', 
            maxWidth: '600px', 
            margin: '0 auto 2rem' 
          }}>
            OpenMe 连接您的个人数据与 AI 应用，通过开放协议提供更智能、更个性化的 AI 体验
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/get-started" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              立即开始
            </Link>
            <Link to="/demo" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              观看演示
            </Link>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">核心能力</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔗</div>
              <h3 className="text-xl font-bold mb-4">广泛数据接入</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                支持笔记、博客、邮件、知识库等多种个人数据源，通过 API 无缝集成
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
              <h3 className="text-xl font-bold mb-4">AI 应用增强</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                通过 MCP 协议连接各类 AI 应用，提供个性化上下文，输出更贴合需求的结果
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔄</div>
              <h3 className="text-xl font-bold mb-4">数据资产增值</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                AI 生成的内容可反向推送回 OpenMe，持续丰富个人数据资产
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Showcase */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">集成生态</h2>
          <div className="grid grid-2">
            <div>
              <h3 className="text-2xl font-bold mb-4">数据源接入</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {['Notion', 'Obsidian', 'Gmail', '微信', '知乎', 'GitHub', 'Slack', 'Telegram'].map(source => (
                  <span key={source} style={{ 
                    padding: '0.5rem 1rem', 
                    backgroundColor: 'var(--bg-primary)', 
                    borderRadius: 'var(--radius)',
                    fontSize: '0.875rem',
                    border: '1px solid var(--border-color)'
                  }}>
                    {source}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">AI 应用平台</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {['ChatGPT', 'Claude', 'Cursor', 'Kiro CLI', 'Continue', 'Codeium'].map(platform => (
                  <span key={platform} style={{ 
                    padding: '0.5rem 1rem', 
                    backgroundColor: 'var(--bg-primary)', 
                    borderRadius: 'var(--radius)',
                    fontSize: '0.875rem',
                    border: '1px solid var(--border-color)'
                  }}>
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/integrations" className="btn btn-primary">查看所有集成</Link>
          </div>
        </div>
      </section>

      {/* Trust & Privacy */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">隐私与安全</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
              <h3 className="text-xl font-bold mb-4">数据自主权</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                您完全拥有和控制自己的数据，无厂商锁定
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 className="text-xl font-bold mb-4">端到端加密</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                所有数据传输采用端到端加密，确保隐私安全
              </p>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌐</div>
              <h3 className="text-xl font-bold mb-4">开放协议</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                基于开放标准构建，支持跨平台互操作
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 className="text-3xl font-bold mb-4">开启您的 AI 个性化之旅</h2>
          <p className="text-lg mb-8" style={{ opacity: 0.9 }}>
            加入 OpenMe 社区，体验真正属于您的 AI 助手
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/get-started" className="btn" style={{ 
              backgroundColor: 'white', 
              color: 'var(--primary-color)',
              fontSize: '1.125rem',
              padding: '1rem 2rem'
            }}>
              免费开始
            </Link>
            <Link to="/contact" className="btn" style={{ 
              backgroundColor: 'transparent', 
              color: 'white',
              border: '1px solid white',
              fontSize: '1.125rem',
              padding: '1rem 2rem'
            }}>
              联系我们
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
