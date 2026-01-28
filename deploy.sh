#!/bin/bash

# OpenMe 官网部署脚本
# 目标服务器: root@192.168.10.254
# 部署路径: /home/shadan/nginx/OpenMe (挂载到容器 /usr/share/nginx/OpenMe)
# 访问域名: openme.com.cn (需配置 DNS)

set -e  # 遇到错误立即退出

echo "🚀 开始部署 OpenMe 官网..."
echo "================================"

# 1. 构建项目
echo "📦 正在构建项目..."
npm run build

if [ ! -d "dist" ]; then
    echo "❌ 构建失败：dist 目录不存在"
    exit 1
fi

echo "✅ 构建完成"

# 2. 创建远程目录（如果不存在）
echo "📁 检查远程目录..."
ssh root@192.168.10.254 "mkdir -p /home/shadan/nginx/OpenMe"

# 3. 检查容器挂载
echo "🔍 检查容器挂载..."
MOUNT_EXISTS=$(ssh root@192.168.10.254 "docker inspect b2314bd52f60 | grep -c '/home/shadan/nginx/OpenMe' || true")

if [ "$MOUNT_EXISTS" -eq "0" ]; then
    echo "⚠️  警告：容器未挂载 OpenMe 目录"
    echo "需要重启容器添加挂载，请手动执行："
    echo "docker stop b2314bd52f60"
    echo "docker run -d --name nginx_new -p 8079:80 \\"
    echo "  -v /home/shadan/nginx/OpenMe:/usr/share/nginx/OpenMe:rw \\"
    echo "  -v /home/shadan/nginx/web:/usr/share/nginx/web:rw \\"
    echo "  -v /home/shadan/nginx/laolaibao:/usr/share/nginx/laolaibao:rw \\"
    echo "  -v /home/shadan/nginx/pintu:/usr/share/nginx/pintu:rw \\"
    echo "  -v /home/shadan/nginx/www:/usr/share/nginx/html:rw \\"
    echo "  -v /home/shadan/nginx/nginx.conf:/etc/nginx/nginx.conf:rw \\"
    echo "  -v /home/shadan/nginx/conf:/etc/nginx/conf.d:rw \\"
    echo "  nginx:latest"
    echo ""
    read -p "是否继续部署文件？(y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# 4. 备份现有文件（如果存在）
echo "💾 备份现有文件..."
BACKUP_NAME="openme_backup_$(date +%Y%m%d_%H%M%S)"
ssh root@192.168.10.254 "
    if [ -d /home/shadan/nginx/OpenMe ] && [ \"\$(ls -A /home/shadan/nginx/OpenMe)\" ]; then
        mkdir -p /home/shadan/nginx/backups
        cp -r /home/shadan/nginx/OpenMe /home/shadan/nginx/backups/${BACKUP_NAME}
        echo '✅ 备份完成: ${BACKUP_NAME}'
    else
        echo '⚠️  无需备份（目录为空或不存在）'
    fi
"

# 5. 清空目标目录
echo "🧹 清空目标目录..."
ssh root@192.168.10.254 "rm -rf /home/shadan/nginx/OpenMe/*"

# 6. 上传文件
echo "📤 上传文件到服务器..."
scp -r dist/* root@192.168.10.254:/home/shadan/nginx/OpenMe/

# 7. 设置权限
echo "🔐 设置文件权限..."
ssh root@192.168.10.254 "chmod -R 755 /home/shadan/nginx/OpenMe"

# 8. 重载 Nginx
echo "🔄 重载 Nginx 配置..."
ssh root@192.168.10.254 "docker exec b2314bd52f60 nginx -s reload"

# 9. 验证部署
echo "✅ 验证部署..."
FILE_COUNT=$(ssh root@192.168.10.254 "ls -1 /home/shadan/nginx/OpenMe | wc -l")
echo "📊 已部署 ${FILE_COUNT} 个文件/目录"

echo "================================"
echo "🎉 部署完成！"
echo ""
echo "📍 部署位置: root@192.168.10.254:/home/shadan/nginx/OpenMe"
echo "🌐 访问地址: http://openme.com.cn (需配置 DNS 解析到 192.168.10.254)"
echo "🌐 临时访问: http://192.168.10.254:8079 (需在 nginx 配置中添加 IP 访问)"
echo ""
echo "💡 如需回滚，备份位置: /home/shadan/nginx/backups/${BACKUP_NAME}"
echo ""
