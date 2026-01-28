#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js'
import axios from 'axios'

const API_KEY = process.env.OPENME_API_KEY
const API_URL = process.env.OPENME_API_URL || 'http://localhost:3000/api/v1'

if (!API_KEY) {
  console.error('Error: OPENME_API_KEY environment variable is required')
  process.exit(1)
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'x-api-key': API_KEY
  }
})

const server = new Server(
  {
    name: 'openme-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
)

// 列出可用工具
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'search_personal_data',
        description: '搜索用户的个人数据，包括笔记、文档、邮件等',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: '搜索关键词'
            },
            source_types: {
              type: 'array',
              items: { type: 'string' },
              description: '限制搜索的数据源类型（可选）'
            },
            limit: {
              type: 'number',
              description: '返回结果数量限制（默认10）'
            }
          },
          required: ['query']
        }
      },
      {
        name: 'save_content',
        description: '保存 AI 生成的内容到用户的数据源',
        inputSchema: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              description: '内容标题'
            },
            content: {
              type: 'string',
              description: '内容正文'
            },
            source_type: {
              type: 'string',
              description: '保存到的数据源类型'
            },
            tags: {
              type: 'array',
              items: { type: 'string' },
              description: '标签'
            }
          },
          required: ['title', 'content']
        }
      },
      {
        name: 'get_user_profile',
        description: '获取用户画像，包括兴趣、主题等',
        inputSchema: {
          type: 'object',
          properties: {}
        }
      },
      {
        name: 'list_data_sources',
        description: '列出用户已连接的数据源',
        inputSchema: {
          type: 'object',
          properties: {}
        }
      }
    ]
  }
})

// 处理工具调用
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params

  try {
    switch (name) {
      case 'search_personal_data': {
        const { data } = await api.post('/query', {
          query: args.query,
          source_types: args.source_types,
          limit: args.limit || 10
        })
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(data.results, null, 2)
            }
          ]
        }
      }

      case 'save_content': {
        const { data } = await api.post('/save', {
          title: args.title,
          content: args.content,
          source_type: args.source_type,
          tags: args.tags
        })
        
        return {
          content: [
            {
              type: 'text',
              text: `内容已保存: ${JSON.stringify(data)}`
            }
          ]
        }
      }

      case 'get_user_profile': {
        const { data } = await api.get('/profile')
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(data, null, 2)
            }
          ]
        }
      }

      case 'list_data_sources': {
        const { data } = await api.get('/data-sources')
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(data.dataSources, null, 2)
            }
          ]
        }
      }

      default:
        throw new Error(`Unknown tool: ${name}`)
    }
  } catch (error: any) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error.response?.data?.error || error.message}`
        }
      ],
      isError: true
    }
  }
})

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('OpenMe MCP Server running on stdio')
}

main().catch((error) => {
  console.error('Server error:', error)
  process.exit(1)
})
