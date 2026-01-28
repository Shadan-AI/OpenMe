import React, { useState } from 'react'

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    type: 'general',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 这里可以添加表单提交逻辑
    console.log('表单提交:', formData)
    alert('感谢您的留言！我们会尽快回复您。')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">联系我们</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            我们随时准备为您提供支持，解答疑问，探讨合作机会
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📧</div>
              <h3 className="text-xl font-bold mb-4">邮件联系</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                发送邮件获得详细回复
              </p>
              <div style={{ fontSize: '0.875rem' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>商务合作：</strong> 
                  <a href="mailto:business@openme.ai" style={{ color: 'var(--primary-color)' }}>
                    business@openme.ai
                  </a>
                </div>
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>技术支持：</strong> 
                  <a href="mailto:support@openme.ai" style={{ color: 'var(--primary-color)' }}>
                    support@openme.ai
                  </a>
                </div>
                <div>
                  <strong>媒体咨询：</strong> 
                  <a href="mailto:media@openme.ai" style={{ color: 'var(--primary-color)' }}>
                    media@openme.ai
                  </a>
                </div>
              </div>
            </div>

            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
              <h3 className="text-xl font-bold mb-4">在线客服</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                实时聊天获得即时帮助
              </p>
              <div style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
                <strong>服务时间：</strong><br/>
                周一至周五 9:00-18:00 (UTC+8)<br/>
                周末 10:00-16:00 (UTC+8)
              </div>
              <button className="btn btn-primary" style={{ fontSize: '0.875rem' }}>
                开始聊天
              </button>
            </div>

            <div className="card text-center">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📱</div>
              <h3 className="text-xl font-bold mb-4">社交媒体</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                关注我们获取最新动态
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                <a href="https://twitter.com/openme_ai" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                  🐦 Twitter @openme_ai
                </a>
                <a href="https://linkedin.com/company/openme-ai" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                  💼 LinkedIn
                </a>
                <a href="https://github.com/openme-ai" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                  🐙 GitHub
                </a>
                <a href="/community" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
                  💬 微信群组
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: '4rem', alignItems: 'start' }}>
            <div>
              <h2 className="text-3xl font-bold mb-4">发送消息</h2>
              <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>
                填写下面的表单，我们会在24小时内回复您的消息。
              </p>
              
              <div style={{ marginBottom: '2rem' }}>
                <h3 className="text-lg font-bold mb-4">常见问题类型</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <div>🔧 <strong>技术支持</strong> - API 集成、MCP 配置、故障排除</div>
                  <div>💼 <strong>商务合作</strong> - 企业服务、合作伙伴、投资咨询</div>
                  <div>📚 <strong>产品咨询</strong> - 功能介绍、使用指导、最佳实践</div>
                  <div>🎯 <strong>功能建议</strong> - 新功能需求、产品改进建议</div>
                  <div>📰 <strong>媒体采访</strong> - 新闻报道、行业分析、专家访谈</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4">联系信息</h3>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>公司地址：</strong> 北京市海淀区中关村软件园
                  </div>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>邮政编码：</strong> 100190
                  </div>
                  <div>
                    <strong>工商注册：</strong> 北京开放智能科技有限公司
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                    姓名 *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                    邮箱 *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                    公司/组织
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius)',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                    咨询类型 *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius)',
                      fontSize: '1rem'
                    }}
                  >
                    <option value="general">一般咨询</option>
                    <option value="technical">技术支持</option>
                    <option value="business">商务合作</option>
                    <option value="product">产品咨询</option>
                    <option value="feature">功能建议</option>
                    <option value="media">媒体采访</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                    详细描述 *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="请详细描述您的问题或需求..."
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius)',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  发送消息
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">常见问题</h2>
          <div className="grid grid-2" style={{ gap: '2rem' }}>
            <div className="card">
              <h3 className="text-lg font-bold mb-2">如何开始使用 OpenMe？</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                您可以访问我们的<a href="/get-started" style={{ color: 'var(--primary-color)' }}>快速开始</a>页面，
                按照步骤注册账号并连接您的第一个数据源。整个过程只需要几分钟。
              </p>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">OpenMe 如何保护我的数据安全？</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                我们采用端到端加密、零知识架构和严格的访问控制。您的数据始终在您的控制之下，
                我们无法访问您的原始数据内容。
              </p>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">支持哪些 AI 应用平台？</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                目前支持 ChatGPT、Claude、Cursor、Kiro CLI 等主流平台，通过 MCP 协议实现无缝集成。
                查看<a href="/integrations" style={{ color: 'var(--primary-color)' }}>完整列表</a>。
              </p>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">企业版有什么特殊功能？</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                企业版提供团队协作、高级安全控制、私有部署、专属技术支持等功能。
                请<a href="mailto:business@openme.ai" style={{ color: 'var(--primary-color)' }}>联系我们</a>了解详情。
              </p>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">如何参与开源贡献？</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                欢迎访问我们的<a href="https://github.com/openme-ai" style={{ color: 'var(--primary-color)' }}>GitHub</a>
                仓库，查看贡献指南。您可以提交代码、报告问题、完善文档或参与讨论。
              </p>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">有技术问题如何获得帮助？</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                您可以通过<a href="/community" style={{ color: 'var(--primary-color)' }}>社区</a>、
                <a href="mailto:support@openme.ai" style={{ color: 'var(--primary-color)' }}>技术支持邮箱</a>
                或在线客服获得帮助。我们的技术团队会及时回复。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
