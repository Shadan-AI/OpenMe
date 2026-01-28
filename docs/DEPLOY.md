# OpenMe 官网部署指南

## 快速部署

### 1. 一键部署
```bash
./deploy.sh
```

### 2. 首次部署需要配置 Nginx

#### 上传 Nginx 配置
```bash
scp nginx.conf.example root@192.168.10.254:/etc/nginx/sites-available/openme
```

#### 在服务器上执行
```bash
ssh root@192.168.10.254

# 编辑配置文件，修改域名
nano /etc/nginx/sites-available/openme

# 创建软链接
ln -s /etc/nginx/sites-available/openme /etc/nginx/sites-enabled/

# 测试配置
nginx -t

# 重载 Nginx
systemctl reload nginx
```

## 部署架构

```
本地开发环境
    ↓ (npm run build)
dist/ 目录
    ↓ (./deploy.sh)
服务器: root@192.168.10.254
    ↓
/home/shadan/nginx/OpenMe/
    ↓ (Nginx)
公网访问
```

## 目录结构

```
服务器目录结构:
/home/shadan/nginx/
├── OpenMe/              # 网站文件
│   ├── index.html
│   └── assets/
└── backups/             # 自动备份
    ├── openme_backup_20240126_180000/
    └── openme_backup_20240126_190000/
```

## 回滚操作

如果部署出现问题，可以快速回滚：

```bash
ssh root@192.168.10.254

# 查看备份列表
ls -la /home/shadan/nginx/backups/

# 回滚到指定备份
BACKUP_NAME="openme_backup_20240126_180000"
rm -rf /home/shadan/nginx/OpenMe/*
cp -r /home/shadan/nginx/backups/${BACKUP_NAME}/* /home/shadan/nginx/OpenMe/

# 重载 Nginx
systemctl reload nginx
```

## 常见问题

### 1. SSH 连接失败
```bash
# 测试 SSH 连接
ssh root@192.168.10.254 "echo 'SSH 连接成功'"

# 如果需要配置 SSH 密钥
ssh-copy-id root@192.168.10.254
```

### 2. 权限问题
```bash
# 在服务器上修复权限
ssh root@192.168.10.254 "
    chown -R www-data:www-data /home/shadan/nginx/OpenMe
    chmod -R 755 /home/shadan/nginx/OpenMe
"
```

### 3. Nginx 配置错误
```bash
# 查看 Nginx 错误日志
ssh root@192.168.10.254 "tail -f /var/log/nginx/openme_error.log"

# 测试配置
ssh root@192.168.10.254 "nginx -t"
```

### 4. 网站无法访问
```bash
# 检查 Nginx 状态
ssh root@192.168.10.254 "systemctl status nginx"

# 检查端口监听
ssh root@192.168.10.254 "netstat -tlnp | grep :80"

# 检查防火墙
ssh root@192.168.10.254 "ufw status"
```

## 性能优化

### 启用 Gzip 压缩
已在 nginx.conf.example 中配置

### 启用浏览器缓存
已在 nginx.conf.example 中配置静态资源缓存

### 配置 HTTPS
```bash
# 安装 Certbot
ssh root@192.168.10.254 "apt install certbot python3-certbot-nginx -y"

# 获取 SSL 证书
ssh root@192.168.10.254 "certbot --nginx -d openme.ai -d www.openme.ai"
```

## 监控和维护

### 查看访问日志
```bash
ssh root@192.168.10.254 "tail -f /var/log/nginx/openme_access.log"
```

### 查看错误日志
```bash
ssh root@192.168.10.254 "tail -f /var/log/nginx/openme_error.log"
```

### 清理旧备份
```bash
# 保留最近 10 个备份
ssh root@192.168.10.254 "
    cd /home/shadan/nginx/backups
    ls -t | tail -n +11 | xargs rm -rf
"
```

## 自动化部署

### 设置 Git Hook（可选）
```bash
# 在本地仓库创建 post-commit hook
cat > .git/hooks/post-commit << 'EOF'
#!/bin/bash
echo "代码已提交，是否部署到服务器？(y/n)"
read -r response
if [[ "$response" == "y" ]]; then
    ./deploy.sh
fi
EOF

chmod +x .git/hooks/post-commit
```

## 联系支持

如遇到部署问题，请联系：
- 技术支持: support@openme.ai
- GitHub Issues: https://github.com/openme-ai/website/issues
