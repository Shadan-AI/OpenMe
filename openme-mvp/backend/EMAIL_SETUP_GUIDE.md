# Email 连接配置指南

OpenMe 支持通过 IMAP 协议连接各种邮箱服务，将邮件内容同步到个人知识库。

## 支持的邮箱服务

### Gmail

**服务器配置:**
- Host: `imap.gmail.com`
- Port: `993`
- TLS: `true`

**设置步骤:**
1. 登录 Gmail 网页版
2. 进入 **设置 > 转发和 POP/IMAP**
3. 启用 **IMAP 访问**
4. 访问 [Google 账号安全设置](https://myaccount.google.com/security)
5. 开启 **两步验证**（如果未开启）
6. 生成 **应用专用密码**:
   - 选择应用: 邮件
   - 选择设备: 其他（自定义名称）
   - 复制生成的 16 位密码
7. 使用应用专用密码而不是 Gmail 密码

**示例配置:**
```json
{
  "type": "gmail",
  "name": "My Gmail",
  "emailConfig": {
    "host": "imap.gmail.com",
    "port": 993,
    "user": "your@gmail.com",
    "password": "xxxx xxxx xxxx xxxx",
    "tls": true
  }
}
```

### Outlook / Hotmail

**服务器配置:**
- Host: `outlook.office365.com`
- Port: `993`
- TLS: `true`

**设置步骤:**
1. 登录 Outlook 网页版
2. 进入 **设置 > 查看所有 Outlook 设置**
3. 选择 **邮件 > 同步电子邮件**
4. 确保 **IMAP** 已启用
5. 直接使用 Outlook 账号和密码

**示例配置:**
```json
{
  "type": "outlook",
  "name": "My Outlook",
  "emailConfig": {
    "host": "outlook.office365.com",
    "port": 993,
    "user": "your@outlook.com",
    "password": "your_password",
    "tls": true
  }
}
```

### QQ 邮箱

**服务器配置:**
- Host: `imap.qq.com`
- Port: `993`
- TLS: `true`

**设置步骤:**
1. 登录 [QQ 邮箱网页版](https://mail.qq.com)
2. 进入 **设置 > 账户**
3. 找到 **POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV服务**
4. 开启 **IMAP/SMTP服务**
5. 按照提示发送短信验证
6. 生成 **授权码**（16位）
7. 使用授权码而不是 QQ 密码

**示例配置:**
```json
{
  "type": "email",
  "name": "My QQ Mail",
  "emailConfig": {
    "host": "imap.qq.com",
    "port": 993,
    "user": "your@qq.com",
    "password": "your_authorization_code",
    "tls": true
  }
}
```

### 163 邮箱

**服务器配置:**
- Host: `imap.163.com`
- Port: `993`
- TLS: `true`

**设置步骤:**
1. 登录 [163 邮箱网页版](https://mail.163.com)
2. 进入 **设置 > POP3/SMTP/IMAP**
3. 开启 **IMAP/SMTP服务**
4. 设置 **客户端授权密码**
5. 使用授权密码而不是登录密码

**示例配置:**
```json
{
  "type": "email",
  "name": "My 163 Mail",
  "emailConfig": {
    "host": "imap.163.com",
    "port": 993,
    "user": "your@163.com",
    "password": "your_authorization_password",
    "tls": true
  }
}
```

## 自定义邮件服务器

如果您使用的是企业邮箱或其他邮件服务，可以手动配置 IMAP 参数：

```json
{
  "type": "email",
  "name": "Custom Mail Server",
  "emailConfig": {
    "host": "imap.example.com",
    "port": 993,
    "user": "your@example.com",
    "password": "your_password",
    "tls": true
  }
}
```

**常见 IMAP 端口:**
- `993`: IMAP over SSL/TLS（推荐）
- `143`: IMAP with STARTTLS
- `143`: IMAP 明文（不推荐）

## API 使用示例

### 1. 获取预设配置

```bash
curl http://localhost:3000/api/v1/email-config/presets
```

### 2. 测试连接

```bash
curl -X POST http://localhost:3000/api/v1/email-config/test \
  -H "Content-Type: application/json" \
  -d '{
    "host": "imap.gmail.com",
    "port": 993,
    "user": "your@gmail.com",
    "password": "your_app_password",
    "tls": true
  }'
```

### 3. 连接邮箱

```bash
curl -X POST http://localhost:3000/api/v1/data-sources \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "gmail",
    "name": "My Gmail",
    "emailConfig": {
      "host": "imap.gmail.com",
      "port": 993,
      "user": "your@gmail.com",
      "password": "your_app_password",
      "tls": true
    }
  }'
```

### 4. 同步邮件

```bash
curl -X POST http://localhost:3000/api/v1/data-sources/{sourceId}/sync \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 同步说明

- 每次同步最多获取最近 **100 封邮件**
- 邮件内容会被提取并存储为纯文本
- 支持的内容格式: 纯文本、HTML（自动转换）
- 邮件附件暂不支持（计划中）
- 同步是增量的，已同步的邮件不会重复

## 隐私和安全

- 邮件凭证加密存储在数据库中
- 仅同步邮件内容，不会发送或修改邮件
- 建议使用应用专用密码而不是主密码
- 可以随时断开连接并删除已同步的数据

## 故障排查

### 连接失败

1. **检查服务器地址和端口**: 确保 host 和 port 正确
2. **检查用户名**: 通常是完整的邮箱地址
3. **检查密码**: 
   - Gmail: 必须使用应用专用密码
   - QQ/163: 必须使用授权码
   - Outlook: 使用账号密码
4. **检查 IMAP 是否启用**: 在邮箱设置中确认
5. **防火墙**: 确保端口 993 未被阻止

### 同步慢或超时

- 邮件数量过多时首次同步可能较慢
- 建议在网络良好的环境下进行
- 可以查看服务器日志了解详细进度

### 授权码问题

- QQ/163 邮箱的授权码有效期较长，但可能会过期
- 如果连接失败，尝试重新生成授权码
- 授权码通常是 16 位字符，注意不要包含空格

## 技术细节

- 协议: IMAP (Internet Message Access Protocol)
- 加密: TLS/SSL
- 库: `imap` + `mailparser`
- 存储: MongoDB (documents collection)
- 索引: user_id + metadata.email_id

## 未来计划

- [ ] 支持邮件附件同步
- [ ] 支持邮件发送（SMTP）
- [ ] 支持邮件文件夹选择
- [ ] 支持邮件搜索过滤
- [ ] 支持 OAuth 认证（Gmail）
- [ ] 支持增量同步优化
