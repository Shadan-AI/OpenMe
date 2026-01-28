# OpenMe

**AI 时代的个人信息底座 | Personal Information Infrastructure for the AI Era**

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)

## 简介

OpenMe 通过 **OpenMe Connect Protocol (OCP)** 连接个人数据源（Notion、GitHub、Gmail、飞书、钉钉等）与 AI 应用，让 AI 基于你的个人上下文提供智能服务。数据归你所有，AI 访问需你授权。

## 核心特性

- 🔌 **统一协议** - OCP 标准化个人数据访问
- 🔐 **用户控制** - 一键开关 AI 访问权限
- 🔄 **双向数据流** - AI 可读取和保存内容
- 🌐 **9种数据源** - Notion、GitHub、Gmail、飞书、钉钉、企业微信、百度网盘等
- 🤖 **AI 集成** - 通过 MCP 集成 Claude、Cursor、Kiro
- 🔍 **智能搜索** - 全文搜索 + 语义搜索（计划中）

## 快速开始

```bash
git clone https://github.com/openme-ai/openme.git
cd openme/openme-mvp
docker-compose up -d
# 访问 http://localhost:5173
```

## 技术栈

**后端**: Node.js + Express + TypeScript + PostgreSQL + MongoDB + Redis  
**前端**: React 18 + TypeScript + Vite  
**MCP**: @modelcontextprotocol/sdk

## 文档

- [OCP 协议](OCP_PROTOCOL.md)
- [API 文档](openme-mvp/backend/README.md)
- [MCP 集成](openme-mvp/mcp-server/README.md)

## 许可证

MIT License

---

**Built with ❤️ for the AI Era**
