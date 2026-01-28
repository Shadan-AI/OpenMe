import React from 'react'

const CommunityPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">OpenMe 社区</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            加入全球开发者和用户社区，共同构建 AI 时代的个人数据生态
          </p>
        </div>
      </section>

      {/* Community Stats */}
      <section className="section">
        <div className="container">
          <div className="grid grid-3 text-center">
            <div className="card">
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
                10K+
              </div>
              <h3 className="text-lg font-bold mb-2">活跃用户</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                来自全球的个人用户和企业客户
              </p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
                500+
              </div>
              <h3 className="text-lg font-bold mb-2">开发者</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                贡献代码和集成方案的技术专家
              </p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
                50+
              </div>
              <h3 className="text-lg font-bold mb-2">集成应用</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                支持的数据源和 AI 应用平台
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Channels */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">社区渠道</h2>
          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2rem', marginRight: '1rem' }}>💬</div>
                <h3 className="text-xl font-bold">Discord 社区</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                实时交流、技术讨论、问题解答的主要平台
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <strong>频道包括：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem', color: 'var(--text-secondary)' }}>
                  <li>💡 产品讨论</li>
                  <li>🔧 技术支持</li>
                  <li>📢 产品更新</li>
                  <li>🎯 功能建议</li>
                  <li>🤝 合作交流</li>
                </ul>
              </div>
              <a href="https://discord.gg/openme" className="btn btn-primary">加入 Discord</a>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2rem', marginRight: '1rem' }}>🐙</div>
                <h3 className="text-xl font-bold">GitHub 社区</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                开源项目、代码贡献、问题追踪的技术中心
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <strong>仓库包括：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem', color: 'var(--text-secondary)' }}>
                  <li>📦 SDK 和工具</li>
                  <li>🔌 MCP 服务器</li>
                  <li>📖 文档和示例</li>
                  <li>🐛 问题反馈</li>
                  <li>🚀 功能请求</li>
                </ul>
              </div>
              <a href="https://github.com/openme-ai" className="btn btn-primary">访问 GitHub</a>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2rem', marginRight: '1rem' }}>📱</div>
                <h3 className="text-xl font-bold">微信群组</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                中文用户交流、产品反馈、使用技巧分享
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <strong>群组特色：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem', color: 'var(--text-secondary)' }}>
                  <li>🇨🇳 中文交流</li>
                  <li>📚 使用教程</li>
                  <li>💡 创意分享</li>
                  <li>🎉 活动通知</li>
                  <li>🤖 AI 应用讨论</li>
                </ul>
              </div>
              <a href="/contact" className="btn btn-primary">获取群二维码</a>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ fontSize: '2rem', marginRight: '1rem' }}>📺</div>
                <h3 className="text-xl font-bold">YouTube 频道</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                视频教程、产品演示、技术分享的视觉平台
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <strong>内容类型：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem', color: 'var(--text-secondary)' }}>
                  <li>🎬 产品演示</li>
                  <li>📖 使用教程</li>
                  <li>🔧 集成指南</li>
                  <li>💬 用户访谈</li>
                  <li>🚀 新功能介绍</li>
                </ul>
              </div>
              <a href="https://youtube.com/@openme-ai" className="btn btn-primary">订阅频道</a>
            </div>
          </div>
        </div>
      </section>

      {/* Community Events */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">社区活动</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="text-lg font-bold mb-4">🎯 每月开发者聚会</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                线上技术分享会，邀请社区开发者分享集成经验和最佳实践
              </p>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                下次活动：2024年2月15日 20:00 (UTC+8)
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4">🏆 黑客马拉松</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                季度创新竞赛，鼓励开发者构建基于 OpenMe 的创新应用
              </p>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                奖金池：$10,000 + OpenMe Pro 订阅
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4">📚 用户故事分享</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                邀请用户分享使用 OpenMe 的创意场景和效果反馈
              </p>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                参与即可获得限量版周边礼品
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contribution */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">参与贡献</h2>
          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div>
              <h3 className="text-2xl font-bold mb-4">如何贡献</h3>
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 className="text-lg font-bold mb-2">💻 代码贡献</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    参与 SDK 开发、MCP 服务器优化、文档完善
                  </p>
                  <a href="https://github.com/openme-ai/contributing" style={{ 
                    color: 'var(--primary-color)', 
                    textDecoration: 'none',
                    fontSize: '0.875rem'
                  }}>
                    查看贡献指南 →
                  </a>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 className="text-lg font-bold mb-2">🐛 问题反馈</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    报告 bug、提出功能建议、改进用户体验
                  </p>
                  <a href="https://github.com/openme-ai/issues" style={{ 
                    color: 'var(--primary-color)', 
                    textDecoration: 'none',
                    fontSize: '0.875rem'
                  }}>
                    提交问题 →
                  </a>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 className="text-lg font-bold mb-2">📖 文档翻译</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    帮助翻译文档到不同语言，让更多用户受益
                  </p>
                  <a href="/community/translation" style={{ 
                    color: 'var(--primary-color)', 
                    textDecoration: 'none',
                    fontSize: '0.875rem'
                  }}>
                    参与翻译 →
                  </a>
                </div>

                <div>
                  <h4 className="text-lg font-bold mb-2">🎨 设计贡献</h4>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    UI/UX 设计、品牌素材、用户体验优化
                  </p>
                  <a href="/community/design" style={{ 
                    color: 'var(--primary-color)', 
                    textDecoration: 'none',
                    fontSize: '0.875rem'
                  }}>
                    设计贡献 →
                  </a>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-4">贡献者权益</h3>
              <div style={{ marginBottom: '1rem' }}>
                <h4 className="font-bold mb-2">🏅 认可体系</h4>
                <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem', fontSize: '0.875rem' }}>
                  <li>GitHub 贡献者徽章</li>
                  <li>社区排行榜展示</li>
                  <li>年度贡献者证书</li>
                  <li>OpenMe 官网致谢</li>
                </ul>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h4 className="font-bold mb-2">🎁 实物奖励</h4>
                <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem', fontSize: '0.875rem' }}>
                  <li>限量版 T恤 和贴纸</li>
                  <li>OpenMe Pro 免费订阅</li>
                  <li>技术会议门票</li>
                  <li>现金奖励（重大贡献）</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">🤝 职业机会</h4>
                <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem', fontSize: '0.875rem' }}>
                  <li>优先内推机会</li>
                  <li>技术顾问邀请</li>
                  <li>合作项目机会</li>
                  <li>行业人脉拓展</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">社区准则</h2>
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="grid grid-2" style={{ gap: '2rem' }}>
              <div>
                <h3 className="text-lg font-bold mb-4">✅ 我们鼓励</h3>
                <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                  <li>友善和尊重的交流</li>
                  <li>建设性的反馈和建议</li>
                  <li>分享知识和经验</li>
                  <li>帮助新手用户</li>
                  <li>开放和包容的讨论</li>
                  <li>创新和实验精神</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-4">❌ 我们禁止</h3>
                <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem' }}>
                  <li>人身攻击和骚扰</li>
                  <li>垃圾信息和广告</li>
                  <li>恶意代码和安全威胁</li>
                  <li>侵犯知识产权</li>
                  <li>政治和宗教争议</li>
                  <li>违法违规内容</li>
                </ul>
              </div>
            </div>
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <a href="/community/guidelines" className="btn btn-secondary">
                查看完整社区准则
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CommunityPage
