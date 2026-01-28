import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      zIndex: 1000 
    }}>
      <div className="container">
        <nav style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          padding: '1rem 0' 
        }}>
          <Link to="/" style={{ 
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none' 
          }}>
            <Logo size="sm" />
          </Link>
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '2rem' 
          }}>
            <div style={{ 
              display: window.innerWidth > 768 ? 'flex' : (isMenuOpen ? 'flex' : 'none'),
              gap: '2rem',
              flexDirection: window.innerWidth > 768 ? 'row' : 'column',
              position: window.innerWidth > 768 ? 'static' : 'absolute',
              top: window.innerWidth > 768 ? 'auto' : '100%',
              left: window.innerWidth > 768 ? 'auto' : 0,
              right: window.innerWidth > 768 ? 'auto' : 0,
              backgroundColor: window.innerWidth > 768 ? 'transparent' : 'white',
              padding: window.innerWidth > 768 ? 0 : '1rem',
              boxShadow: window.innerWidth > 768 ? 'none' : 'var(--shadow-md)'
            }}>
              <Link to="/features" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>功能特性</Link>
              <Link to="/use-cases" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>使用场景</Link>
              <Link to="/integrations" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>集成生态</Link>
              <Link to="/developers" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>开发者</Link>
              <Link to="/community" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>社区</Link>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Link to="/contact" className="btn btn-secondary">联系我们</Link>
              <Link to="/get-started" className="btn btn-primary">开始使用</Link>
            </div>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ 
                display: window.innerWidth > 768 ? 'none' : 'block',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              ☰
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
