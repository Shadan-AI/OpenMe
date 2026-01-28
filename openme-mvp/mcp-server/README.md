# OpenMe MCP Server

OpenMe 的 Model Context Protocol (MCP) 服务器实现，让 AI 应用能够访问用户的个人数据。

## 安装

```bash
npm install
npm run build
```

## 配置

### Claude Desktop

编辑 `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "openme": {
      "command": "node",
      "args": ["/path/to/openme-mvp/mcp-server/build/index.js"],
      "env": {
        "OPENME_API_KEY": "your_api_key_here",
        "OPENME_API_URL": "http://localhost:3000/api/v1"
      }
    }
  }
}
```

### Cursor

编辑 `~/.cursor/mcp_config.json`:

```json
{
  "mcpServers": {
    "openme": {
      "command": "node",
      "args": ["/path/to/openme-mvp/mcp-server/build/index.js"],
      "env": {
        "OPENME_API_KEY": "your_api_key_here",
        "OPENME_API_URL": "http://localhost:3000/api/v1"
      }
    }
  }
}
```

### Kiro CLI

编辑 `~/.kiro/mcp_config.json`:

```json
{
  "mcpServers": {
    "openme": {
      "command": "node",
      "args": ["/path/to/openme-mvp/mcp-server/build/index.js"],
      "env": {
        "OPENME_API_KEY": "your_api_key_here",
        "OPENME_API_URL": "http://localhost:3000/api/v1"
      }
    }
  }
}
```

## 可用工具

### 1. search_personal_data

搜索用户的个人数据。

**参数:**
- `query` (string, required): 搜索关键词
- `source_types` (array, optional): 限制搜索的数据源类型
- `limit` (number, optional): 返回结果数量限制

**示例:**
```
搜索我关于 AI 的笔记
```

### 2. save_content

保存 AI 生成的内容到用户的数据源。

**参数:**
- `title` (string, required): 内容标题
- `content` (string, required): 内容正文
- `source_type` (string, optional): 保存到的数据源类型
- `tags` (array, optional): 标签

**示例:**
```
帮我总结今天的会议并保存
```

### 3. get_user_profile

获取用户画像，包括兴趣、主题等。

**示例:**
```
我的兴趣爱好是什么？
```

### 4. list_data_sources

列出用户已连接的数据源。

**示例:**
```
我连接了哪些数据源？
```

## 获取 API Key

1. 登录 OpenMe Web 界面
2. 进入"设置"页面
3. 生成新的 API Key
4. 复制 API Key 并配置到 MCP 客户端

## 测试

```bash
# 设置环境变量
export OPENME_API_KEY="your_api_key"
export OPENME_API_URL="http://localhost:3000/api/v1"

# 运行服务器
npm start
```

## 故障排查

### API Key 无效
- 确认 API Key 格式正确（以 `ocp_live_` 开头）
- 检查 API Key 是否已过期
- 在 Web 界面重新生成

### 连接失败
- 确认后端服务器正在运行
- 检查 API_URL 配置是否正确
- 查看防火墙设置

### 工具不可用
- 重启 MCP 客户端（Claude/Cursor/Kiro）
- 检查配置文件路径是否正确
- 查看客户端日志

## 开发

```bash
# 开发模式
npm run dev

# 构建
npm run build

# 运行
npm start
```

## 架构

```
MCP Client (Claude/Cursor/Kiro)
    ↓ stdio
MCP Server (Node.js)
    ↓ HTTP + API Key
OpenMe Backend API
    ↓
PostgreSQL + MongoDB
```

## 安全

- API Key 通过环境变量传递，不会暴露在代码中
- 所有请求都需要有效的 API Key
- 数据访问受用户权限控制

## 许可证

MIT
