# Token 自动刷新机制

OpenMe 实现了完整的 Token 自动刷新机制，确保数据源连接持续有效。

## 架构设计

### 三层刷新策略

1. **定时刷新** - 后台定时任务每小时检查并刷新即将过期的 token
2. **请求时刷新** - 同步数据时自动检查并刷新过期 token
3. **手动刷新** - 用户可主动触发 token 刷新

## 实现细节

### 1. Token 刷新服务 (`tokenRefresh.ts`)

支持的平台：
- **飞书**: 使用 app_id + app_secret 刷新
- **钉钉**: 使用 appKey + appSecret 刷新
- **企业微信**: 使用 corpId + corpSecret 刷新
- **百度网盘**: 使用 refresh_token 刷新
- **Notion**: OAuth refresh_token 刷新
- **GitHub**: OAuth refresh_token 刷新

### 2. 定时调度器 (`tokenScheduler.ts`)

**运行机制:**
- 服务器启动时自动启动
- 每小时执行一次检查
- 查找超过 1.5 小时未同步的数据源
- 自动刷新 token 并更新数据库

**SQL 查询:**
```sql
SELECT id, type, credentials, last_sync_at
FROM data_sources
WHERE status = 'connected'
  AND type IN ('feishu', 'dingtalk', 'wecom', 'baidupan', 'notion', 'github')
  AND (last_sync_at IS NULL OR last_sync_at < NOW() - INTERVAL '1.5 hours')
```

### 3. 自动刷新中间件 (`tokenRefresh.ts`)

**触发时机:**
- 用户调用同步 API 时
- 检查 last_sync_at 是否超过 1.5 小时
- 自动刷新后继续执行同步

**使用方式:**
```typescript
router.post('/:id/sync', authenticate, autoRefreshToken, async (req, res) => {
  // 同步逻辑
})
```

## API 使用

### 手动刷新 Token

```bash
curl -X POST http://localhost:3000/api/v1/data-sources/{sourceId}/refresh-token \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**响应:**
```json
{
  "success": true,
  "message": "Token refreshed successfully"
}
```

## 配置要求

### 飞书

连接时需提供：
```json
{
  "type": "feishu",
  "name": "My Feishu",
  "accessToken": "initial_token",
  "credentials": {
    "access_token": "initial_token",
    "app_id": "cli_xxx",
    "app_secret": "xxx"
  }
}
```

### 钉钉

```json
{
  "type": "dingtalk",
  "name": "My DingTalk",
  "credentials": {
    "access_token": "initial_token",
    "app_key": "xxx",
    "app_secret": "xxx"
  }
}
```

### 企业微信

```json
{
  "type": "wecom",
  "name": "My WeCom",
  "credentials": {
    "access_token": "initial_token",
    "corp_id": "xxx",
    "corp_secret": "xxx"
  }
}
```

### 百度网盘

```json
{
  "type": "baidupan",
  "name": "My Baidu Pan",
  "credentials": {
    "access_token": "initial_token",
    "refresh_token": "xxx",
    "client_id": "xxx",
    "client_secret": "xxx"
  }
}
```

## Token 生命周期

| 平台 | Access Token 有效期 | Refresh Token 有效期 | 刷新策略 |
|------|-------------------|---------------------|---------|
| 飞书 | 2 小时 | 无 | app_id + app_secret |
| 钉钉 | 2 小时 | 无 | appKey + appSecret |
| 企业微信 | 2 小时 | 无 | corpId + corpSecret |
| 百度网盘 | 30 天 | 10 年 | refresh_token |
| Notion | 永久 | 永久 | OAuth refresh |
| GitHub | 8 小时 | 6 个月 | OAuth refresh |

## 错误处理

### Token 刷新失败

当 token 刷新失败时：
1. 记录错误日志
2. 将数据源状态设为 `error`
3. 用户需要重新授权

**检查错误状态:**
```bash
curl http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**响应示例:**
```json
{
  "dataSources": [
    {
      "id": "xxx",
      "type": "feishu",
      "name": "My Feishu",
      "status": "error",
      "last_sync_at": "2026-01-26T10:00:00Z"
    }
  ]
}
```

### 重新授权

删除旧数据源并重新连接：
```bash
# 1. 删除
curl -X DELETE http://localhost:3000/api/v1/data-sources/{sourceId} \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# 2. 重新连接
curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{...}'
```

## 监控和日志

### 启动日志
```
🚀 OpenMe API Server running on port 3000
✅ Token refresh scheduler started
```

### 刷新日志
```
🔄 Checking 5 data sources for token refresh
✅ Refreshed token for feishu source abc-123
✅ Refreshed token for dingtalk source def-456
❌ Failed to refresh token for wecom source ghi-789
```

### 中间件日志
```
🔄 Auto-refreshing token for feishu source abc-123
```

## 性能优化

### 批量刷新
定时任务批量处理多个数据源，避免频繁数据库查询。

### 缓存策略
刷新后的 token 立即更新到数据库，下次请求直接使用。

### 异步处理
定时刷新不阻塞主线程，失败不影响其他数据源。

## 安全考虑

1. **凭证加密**: app_secret 等敏感信息应加密存储（MVP 暂未实现）
2. **权限验证**: 只能刷新自己的数据源 token
3. **失败限制**: 连续失败多次后停止自动刷新（待实现）
4. **审计日志**: 记录所有 token 刷新操作（待实现）

## 测试

### 测试定时刷新

```bash
# 启动服务器
npm run dev

# 观察日志输出
# 每小时会看到刷新日志
```

### 测试手动刷新

```bash
# 1. 连接数据源
SOURCE_ID=$(curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"type":"feishu","name":"Test","accessToken":"xxx"}' \
  | jq -r '.sourceId')

# 2. 手动刷新
curl -X POST http://localhost:3000/api/v1/data-sources/$SOURCE_ID/refresh-token \
  -H "Authorization: Bearer $TOKEN"
```

### 测试自动刷新

```bash
# 1. 修改数据库，将 last_sync_at 设为 2 小时前
psql -d openme -c "UPDATE data_sources SET last_sync_at = NOW() - INTERVAL '2 hours' WHERE id = '$SOURCE_ID'"

# 2. 触发同步（会自动刷新）
curl -X POST http://localhost:3000/api/v1/data-sources/$SOURCE_ID/sync \
  -H "Authorization: Bearer $TOKEN"
```

## 未来改进

- [ ] 支持更多平台的 token 刷新
- [ ] 实现凭证加密存储
- [ ] 添加刷新失败重试机制
- [ ] 实现刷新操作审计日志
- [ ] 优化刷新时机（基于 token 过期时间）
- [ ] 支持 Webhook 通知 token 即将过期
- [ ] 实现分布式锁避免并发刷新

## 故障排查

### 定时任务未运行
- 检查服务器是否正常启动
- 查看启动日志是否有 "Token refresh scheduler started"
- 检查是否有未捕获的异常

### Token 刷新失败
- 检查 app_id/app_secret 是否正确
- 确认应用权限配置正确
- 查看平台 API 是否有变更
- 检查网络连接是否正常

### 数据库更新失败
- 检查数据库连接
- 确认 credentials 字段格式正确（JSONB）
- 查看数据库日志
