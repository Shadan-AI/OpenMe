# OpenMe 官方网站

OpenMe 是 AI 时代的个人信息底座，通过开放协议连接个人数据与 AI 应用，提供更智能、更个性化的 AI 体验。

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
src/
├── components/          # 可复用组件
│   └── Header.tsx      # 网站头部导航
├── pages/              # 页面组件
│   ├── HomePage.tsx    # 首页
│   ├── FeaturesPage.tsx # 功能特性页
│   ├── UseCasesPage.tsx # 使用场景页
│   ├── IntegrationsPage.tsx # 集成生态页
│   ├── DevelopersPage.tsx # 开发者页面
│   ├── CommunityPage.tsx # 社区页面
│   └── ContactPage.tsx # 联系页面
├── App.tsx             # 主应用组件
├── main.tsx           # 应用入口
└── index.css          # 全局样式
```

## 🎨 设计系统

### 颜色主题

- **主色调**: `#2563eb` (蓝色)
- **辅助色**: `#64748b` (灰色)
- **强调色**: `#06b6d4` (青色)
- **文本色**: `#1e293b` (深灰)
- **背景色**: `#ffffff` (白色)

### 组件样式

- 使用 CSS 变量实现主题系统
- 响应式设计，支持移动端
- 现代简约的视觉风格
- 一致的间距和圆角设计

## 📱 响应式设计

网站采用移动优先的响应式设计：

- **桌面端**: > 768px
- **平板端**: 768px - 1024px  
- **移动端**: < 768px

## 🔧 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **路由**: React Router DOM
- **样式**: 原生 CSS + CSS 变量
- **部署**: 静态网站托管

## 📄 页面说明

### 首页 (HomePage)
- Hero 区域展示核心价值主张
- 功能概览和集成生态展示
- 隐私安全保障说明
- 行动号召区域

### 功能特性 (FeaturesPage)
- 详细的功能介绍和技术说明
- API 集成示例代码
- MCP 协议集成指南
- 双向数据流演示

### 使用场景 (UseCasesPage)
- 个人用户场景案例
- 企业和开发者场景
- 成功案例分享
- 实施指南链接

### 集成生态 (IntegrationsPage)
- 支持的数据源列表
- AI 应用平台集成
- MCP 协议详细说明
- 开发者资源链接

### 开发者中心 (DevelopersPage)
- API 文档和 SDK
- MCP 集成指南
- 代码示例和教程
- 技术支持资源

### 社区 (CommunityPage)
- 社区渠道和统计
- 贡献指南和奖励
- 活动和事件信息
- 社区准则

### 联系我们 (ContactPage)
- 多种联系方式
- 在线联系表单
- 常见问题解答
- 公司信息

## 🌐 部署

### 自动部署到服务器

使用提供的部署脚本一键部署：

```bash
./deploy.sh
```

部署脚本会自动完成以下操作：
1. 构建生产版本
2. 备份现有文件
3. 上传到服务器 `root@192.168.10.254:/home/shadan/nginx/OpenMe`
4. 设置正确的文件权限
5. 验证部署结果

### Nginx 配置

1. 复制 Nginx 配置文件：
```bash
scp nginx.conf.example root@192.168.10.254:/etc/nginx/sites-available/openme
```

2. 在服务器上创建软链接：
```bash
ssh root@192.168.10.254
ln -s /etc/nginx/sites-available/openme /etc/nginx/sites-enabled/
```

3. 测试并重载 Nginx：
```bash
nginx -t
systemctl reload nginx
```

### Vercel 部署

1. 连接 GitHub 仓库到 Vercel
2. 设置构建命令: `npm run build`
3. 设置输出目录: `dist`
4. 自动部署

### Netlify 部署

1. 连接 GitHub 仓库到 Netlify
2. 设置构建命令: `npm run build`
3. 设置发布目录: `dist`
4. 配置重定向规则支持 SPA

## 📈 SEO 优化

- 语义化 HTML 结构
- Meta 标签和描述
- 结构化数据标记
- 图片 alt 属性
- 页面加载性能优化

## 🔒 安全考虑

- 表单输入验证
- XSS 防护
- HTTPS 强制使用
- 内容安全策略 (CSP)

## 📝 内容管理

网站内容采用组件化管理：

- 文本内容直接在组件中维护
- 图片资源放在 `public` 目录
- 样式通过 CSS 变量统一管理
- 多语言支持预留接口

## 🤝 贡献指南

1. Fork 项目仓库
2. 创建功能分支
3. 提交代码变更
4. 创建 Pull Request
5. 代码审查和合并

## 📞 联系方式

- **邮箱**: contact@openme.ai
- **GitHub**: https://github.com/openme-ai
- **社区**: 访问网站了解更多

## 📄 许可证

MIT License - 详见 LICENSE 文件

---

© 2024 OpenMe. 保留所有权利。
