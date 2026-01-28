# OpenMe Frontend

OpenMe 的 Web 前端界面，基于 React + TypeScript 构建。

## 功能

- 🔐 用户注册/登录
- 🔍 全文搜索个人数据
- 📊 数据源管理（连接/同步/删除）
- 🔑 API Key 生成
- 📱 响应式设计

## 技术栈

- React 18
- TypeScript
- Vite
- React Router
- TanStack Query
- Axios

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 页面结构

- `/login` - 登录页面
- `/register` - 注册页面
- `/dashboard` - 仪表板（搜索）
- `/data-sources` - 数据源管理
- `/settings` - 设置（API Key）

## API 配置

前端通过 Vite 代理访问后端 API：

```typescript
// vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true
  }
}
```

生产环境需要配置 Nginx 反向代理或使用环境变量。

## 环境变量

创建 `.env.local`:

```
VITE_API_URL=http://localhost:3000/api/v1
```

## 部署

### Vercel

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Nginx

```nginx
server {
  listen 80;
  server_name openme.example.com;
  root /var/www/openme/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location /api {
    proxy_pass http://localhost:3000;
  }
}
```

## 开发指南

### 添加新页面

1. 创建页面组件 `src/pages/YourPage.tsx`
2. 在 `src/App.tsx` 添加路由
3. 更新导航链接

### 添加新 API 调用

1. 在 `src/api.ts` 添加 API 方法
2. 使用 TanStack Query 管理状态

```typescript
const { data } = useQuery({
  queryKey: ['key'],
  queryFn: async () => {
    const { data } = await api.yourMethod()
    return data
  }
})
```

## 样式

使用原生 CSS + CSS 变量，主题定义在 `src/index.css`。

主色调：
- Primary: `#2563eb`
- Secondary: `#64748b`
- Danger: `#dc2626`

## 许可证

MIT
