# 企业协作平台连接指南

OpenMe 支持连接主流企业协作平台，同步文档和知识库内容。

## 飞书 (Feishu)

### 获取 Access Token

1. 访问 [飞书开放平台](https://open.feishu.cn/)
2. 创建企业自建应用
3. 配置应用权限：
   - `drive:drive` - 查看、评论和下载云空间中的文件
   - `docx:document` - 查看、评论和导出文档
4. 获取 `app_id` 和 `app_secret`
5. 通过 OAuth 2.0 获取 `access_token`

### API 示例

```bash
# 获取 tenant_access_token
curl -X POST https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal \
  -H "Content-Type: application/json" \
  -d '{
    "app_id": "YOUR_APP_ID",
    "app_secret": "YOUR_APP_SECRET"
  }'

# 连接飞书
curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "type": "feishu",
    "name": "My Feishu",
    "accessToken": "FEISHU_ACCESS_TOKEN"
  }'
```

### 支持的内容类型
- 飞书文档 (doc)
- 飞书表格 (sheet) - 仅标题
- 多维表格 (bitable) - 仅标题

---

## 钉钉 (DingTalk)

### 获取 Access Token

1. 访问 [钉钉开放平台](https://open.dingtalk.com/)
2. 创建企业内部应用
3. 配置应用权限：
   - 文档管理权限
   - 知识库读取权限
4. 获取 `AppKey` 和 `AppSecret`
5. 通过 API 获取 `access_token`

### API 示例

```bash
# 获取 access_token
curl -X POST https://api.dingtalk.com/v1.0/oauth2/accessToken \
  -H "Content-Type: application/json" \
  -d '{
    "appKey": "YOUR_APP_KEY",
    "appSecret": "YOUR_APP_SECRET"
  }'

# 连接钉钉
curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "type": "dingtalk",
    "name": "My DingTalk",
    "accessToken": "DINGTALK_ACCESS_TOKEN"
  }'
```

### 支持的内容类型
- 钉钉文档
- 知识库文档

---

## 企业微信 (WeCom)

### 获取 Access Token

1. 访问 [企业微信管理后台](https://work.weixin.qq.com/)
2. 创建企业自建应用
3. 配置应用权限：
   - 微文档读取权限
4. 获取 `corpid` 和 `corpsecret`
5. 通过 API 获取 `access_token`

### API 示例

```bash
# 获取 access_token
curl "https://qyapi.weixin.qq.com/cgi-bin/gettoken?corpid=YOUR_CORP_ID&corpsecret=YOUR_CORP_SECRET"

# 连接企业微信
curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "type": "wecom",
    "name": "My WeCom",
    "accessToken": "WECOM_ACCESS_TOKEN"
  }'
```

### 支持的内容类型
- 企业微信文档
- 微文档

---

## 百度网盘 (Baidu Pan)

### 获取 Access Token

1. 访问 [百度开放平台](https://pan.baidu.com/union/doc/)
2. 创建应用并获取 `API Key` 和 `Secret Key`
3. 通过 OAuth 2.0 授权流程获取 `access_token`

### OAuth 授权流程

```bash
# 1. 引导用户授权
https://openapi.baidu.com/oauth/2.0/authorize?
  response_type=code&
  client_id=YOUR_API_KEY&
  redirect_uri=YOUR_REDIRECT_URI&
  scope=basic,netdisk

# 2. 用户授权后获取 code，换取 access_token
curl "https://openapi.baidu.com/oauth/2.0/token?
  grant_type=authorization_code&
  code=AUTHORIZATION_CODE&
  client_id=YOUR_API_KEY&
  client_secret=YOUR_SECRET_KEY&
  redirect_uri=YOUR_REDIRECT_URI"

# 3. 连接百度网盘
curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "type": "baidupan",
    "name": "My Baidu Pan",
    "accessToken": "BAIDU_ACCESS_TOKEN"
  }'
```

### 支持的文件类型
- 文本文件 (.txt)
- Markdown (.md)
- Word 文档 (.doc, .docx)
- PDF 文档 (.pdf)

### 限制
- 单个文件最大 1MB
- 仅同步根目录文件（可扩展）
- 不支持在线文档编辑

---

## 通用配置说明

### Token 刷新

所有平台的 `access_token` 都有过期时间：
- **飞书**: 2 小时
- **钉钉**: 2 小时
- **企业微信**: 2 小时
- **百度网盘**: 30 天

建议实现 `refresh_token` 机制自动刷新。

### 同步频率

- 手动同步: 调用 `/api/v1/data-sources/:id/sync`
- 自动同步: 建议每小时或每天同步一次
- 增量同步: 基于文档更新时间

### 权限要求

确保应用具有以下权限：
- 读取文档列表
- 读取文档内容
- 访问用户基本信息

### 数据存储

所有同步的文档存储在 MongoDB：
```javascript
{
  user_id: "user_uuid",
  source_id: "source_uuid",
  source_type: "feishu|dingtalk|wecom|baidupan",
  title: "文档标题",
  content: "文档内容",
  metadata: {
    [platform]_id: "平台文档ID",
    url: "文档链接",
    created_at: "创建时间",
    updated_at: "更新时间",
    tags: ["标签"]
  }
}
```

---

## 故障排查

### Token 无效
- 检查 token 是否过期
- 确认应用权限配置正确
- 重新授权获取新 token

### 同步失败
- 查看服务器日志
- 确认网络连接正常
- 检查 API 限流情况

### 内容为空
- 确认文档有内容
- 检查文档类型是否支持
- 查看 API 返回的错误信息

---

## 开发计划

### 即将支持
- [ ] Token 自动刷新
- [ ] 增量同步优化
- [ ] 更多文件类型支持
- [ ] 文件夹递归同步
- [ ] 双向同步（写回）

### 未来计划
- [ ] 语雀 (Yuque)
- [ ] Confluence
- [ ] SharePoint
- [ ] Google Drive
- [ ] Dropbox

---

## 安全建议

1. **Token 安全**: 加密存储 access_token
2. **权限最小化**: 只申请必要的权限
3. **定期审计**: 检查应用访问记录
4. **用户控制**: 允许用户随时断开连接
5. **数据隔离**: 不同用户数据严格隔离

---

## 技术支持

如有问题，请查看：
- [飞书开放平台文档](https://open.feishu.cn/document)
- [钉钉开放平台文档](https://open.dingtalk.com/document)
- [企业微信 API 文档](https://developer.work.weixin.qq.com/document)
- [百度网盘 API 文档](https://pan.baidu.com/union/doc/)
