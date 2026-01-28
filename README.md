# OpenMe

**AI 时代的个人信息底座 | Personal Information Infrastructure for the AI Era**

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)

## 简介

OpenMe 通过 **OpenMe Connect Protocol (OCP)** 连接个人数据源（Notion、GitHub、Gmail、飞书、钉钉等）与 AI 应用，让 AI 基于你的个人上下文提供智能服务。

**核心理念**：数据归你所有，AI 访问需你授权。

## 核心特性

- 🔌 **统一协议** - OCP 标准化个人数据访问接口
- 🔐 **用户控制** - 一键开关 AI 访问权限，细粒度授权管理
- 🔄 **双向数据流** - AI 可读取和保存内容到数据源
- 🌐 **多数据源** - 支持 Notion、GitHub、Gmail、飞书、钉钉、企业微信、百度网盘等
- 🤖 **AI 集成** - 通过 MCP 集成 Claude、Cursor、Kiro 等 AI 工具
- 🔍 **智能搜索** - 全文搜索 + 语义搜索（计划中）
- 🔒 **端到端加密** - 敏感数据加密存储，私钥用户自持

## 项目结构

```
OpenMe/
├── openme-mvp/          # MVP 实现（后端 + 前端 + MCP 服务器）
├── openme-website/      # 官方网站（React + Vite）
├── docs/                # 项目文档
│   ├── OCP_PROTOCOL.md           # OCP 协议规范
│   ├── ENCRYPTION_ARCHITECTURE.md # 加密架构设计
│   ├── MVP_PLAN.md               # MVP 开发计划
│   └── ...
├── src/                 # 官网源码
└── public/              # 静态资源
```

## 快速开始

### 使用 Docker（推荐）

```bash
git clone https://github.com/yourusername/OpenMe.git
cd OpenMe/openme-mvp
docker-compose up -d
```

访问 http://localhost:5173 开始使用。

### 手动安装

详见 [openme-mvp/README.md](openme-mvp/README.md)

## 技术栈

**后端**: Node.js + Express + TypeScript + PostgreSQL + MongoDB + Redis  
**前端**: React 18 + TypeScript + Vite  
**MCP**: @modelcontextprotocol/sdk  
**加密**: Web Crypto API + AES-256-GCM

## 文档

- [OCP 协议规范](docs/OCP_PROTOCOL.md)
- [加密架构设计](docs/ENCRYPTION_ARCHITECTURE.md)
- [API 密钥设计](docs/API_KEY_DESIGN.md)
- [私钥配置指南](docs/PRIVATE_KEY_CONFIGURATION.md)
- [MVP 开发计划](docs/MVP_PLAN.md)
- [后端 API 文档](openme-mvp/backend/README.md)
- [MCP 集成指南](openme-mvp/mcp-server/README.md)

## 开发路线图

- [x] OCP 协议设计
- [x] 加密架构设计
- [x] MVP 后端 API
- [x] MVP 前端界面
- [x] MCP 服务器实现
- [x] 9 种数据源连接器
- [ ] 语义搜索功能
- [ ] 移动端应用
- [ ] 企业版功能

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

- 官网：https://openme.ai
- GitHub：https://github.com/yourusername/OpenMe
- Email：contact@openme.ai

---

**Built with ❤️ for the AI Era**
