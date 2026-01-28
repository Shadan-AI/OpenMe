import React from 'react'

const UseCasesPage: React.FC = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">使用场景</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            OpenMe 适用于各种个人和专业场景，让 AI 真正了解您
          </p>
        </div>
      </section>

      {/* Individual Users */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">个人用户场景</h2>
          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📚</div>
              <h3 className="text-xl font-bold mb-4">知识工作者</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                研究员、作家、咨询师等需要处理大量信息的专业人士
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>典型场景：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>AI 助手基于个人研究笔记提供深度分析</li>
                  <li>写作时自动引用相关的历史资料</li>
                  <li>跨项目的知识关联和洞察发现</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💼</div>
              <h3 className="text-xl font-bold mb-4">商务专业人士</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                销售、市场、项目经理等需要个性化沟通的职业
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>典型场景：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>AI 根据客户历史生成个性化提案</li>
                  <li>会议纪要自动关联项目背景</li>
                  <li>邮件回复基于过往沟通记录</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎓</div>
              <h3 className="text-xl font-bold mb-4">学生和学者</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                在校学生、研究生、博士生等学习和研究人员
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>典型场景：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>论文写作时引用个人文献库</li>
                  <li>课程笔记与作业的智能关联</li>
                  <li>研究进展的自动总结和分析</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏠</div>
              <h3 className="text-xl font-bold mb-4">个人生活管理</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                希望更好管理个人信息和提升生活效率的用户
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>典型场景：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>健康数据分析和建议生成</li>
                  <li>财务记录的智能分类和预测</li>
                  <li>旅行计划基于历史偏好定制</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Users */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">企业和开发者场景</h2>
          <div className="grid grid-2" style={{ gap: '3rem' }}>
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏢</div>
              <h3 className="text-xl font-bold mb-4">企业知识管理</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                需要整合员工个人知识为企业资产的组织
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>应用价值：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>员工经验和知识的结构化管理</li>
                  <li>跨部门信息共享和协作</li>
                  <li>企业 AI 助手的个性化训练</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👨‍💻</div>
              <h3 className="text-xl font-bold mb-4">开发者生态</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                构建个性化 AI 应用的开发者和技术团队
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>技术优势：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>标准化的个人数据接入 API</li>
                  <li>MCP 协议的即插即用集成</li>
                  <li>丰富的 SDK 和开发工具</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎯</div>
              <h3 className="text-xl font-bold mb-4">AI 应用平台</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                希望提供个性化服务的 AI 产品和平台
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>集成收益：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>用户粘性和满意度提升</li>
                  <li>个性化推荐准确率提高</li>
                  <li>差异化竞争优势建立</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔬</div>
              <h3 className="text-xl font-bold mb-4">研究机构</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                需要分析个人数据模式的学术和商业研究组织
              </p>
              <div style={{ backgroundColor: 'var(--bg-accent)', padding: '1rem', borderRadius: 'var(--radius)' }}>
                <strong>研究价值：</strong>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                  <li>匿名化的个人行为数据分析</li>
                  <li>AI 个性化算法的训练数据</li>
                  <li>用户体验和交互模式研究</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-8">成功案例</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="text-lg font-bold mb-2">科技博主 - 张先生</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                "OpenMe 让我的 AI 写作助手能够引用我过去5年的技术文章，生成的内容更有深度和连贯性。"
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                提升写作效率 300%，文章质量显著改善
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">产品经理 - 李女士</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                "通过 OpenMe，我的 AI 助手能够基于项目历史和用户反馈，生成更精准的产品需求文档。"
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                需求分析准确率提升 40%，决策效率翻倍
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold mb-2">创业公司 - TechFlow</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                "集成 OpenMe 后，我们的 AI 客服能够基于客户历史提供个性化服务，客户满意度大幅提升。"
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>
                客户满意度提升 60%，支持效率提高 200%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Guide */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">开始您的 OpenMe 之旅</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
            无论您是个人用户还是企业开发者，OpenMe 都能为您提供合适的解决方案
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/get-started" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              个人用户开始
            </a>
            <a href="/developers" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              开发者文档
            </a>
            <a href="/contact" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              企业咨询
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default UseCasesPage
