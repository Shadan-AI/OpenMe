# OpenMe Connect Protocol - SDK 实现示例

## JavaScript/TypeScript SDK

```typescript
// @openme/sdk/index.ts

export interface OpenMeConfig {
  apiKey: string
  appId: string
  endpoint?: string
}

export interface QueryOptions {
  query: string
  sources?: string[]
  timeRange?: string
  maxResults?: number
  includeContext?: boolean
}

export interface SaveOptions {
  content: {
    type: 'text' | 'image' | 'file' | 'code' | 'audio' | 'video'
    data: string | Buffer
    metadata?: Record<string, any>
  }
  target: {
    destination: string
    folder?: string
    autoClassify?: boolean
  }
}

export class OpenMeClient {
  private config: OpenMeConfig
  private token?: string
  public enabled: boolean = false

  constructor(config: OpenMeConfig) {
    this.config = {
      endpoint: 'https://api.openme.ai/v1',
      ...config
    }
  }

  /**
   * 检查授权状态
   */
  async checkAuth(): Promise<boolean> {
    try {
      const response = await fetch(`${this.config.endpoint}/auth/check`, {
        headers: this.getHeaders()
      })
      return response.ok
    } catch {
      return false
    }
  }

  /**
   * 启用 OpenMe 连接
   */
  async enable(): Promise<void> {
    const authorized = await this.checkAuth()
    if (!authorized) {
      throw new Error('未授权，请先完成授权流程')
    }
    this.enabled = true
  }

  /**
   * 禁用 OpenMe 连接
   */
  async disable(): Promise<void> {
    this.enabled = false
  }

  /**
   * 查询个人数据
   */
  async query(options: QueryOptions): Promise<any> {
    if (!this.enabled) {
      return null
    }

    const response = await fetch(`${this.config.endpoint}/query`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(options)
    })

    if (!response.ok) {
      throw new Error(`Query failed: ${response.statusText}`)
    }

    return response.json()
  }

  /**
   * 获取用户画像
   */
  async getProfile(fields?: string[]): Promise<any> {
    if (!this.enabled) {
      return null
    }

    const response = await fetch(`${this.config.endpoint}/profile`, {
      method: 'GET',
      headers: this.getHeaders()
    })

    return response.json()
  }

  /**
   * 保存内容
   */
  async save(options: SaveOptions): Promise<any> {
    if (!this.enabled) {
      throw new Error('OpenMe 未启用')
    }

    const response = await fetch(`${this.config.endpoint}/save`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(options)
    })

    if (!response.ok) {
      throw new Error(`Save failed: ${response.statusText}`)
    }

    return response.json()
  }

  /**
   * 上传文件
   */
  async upload(file: File | Buffer, metadata: any): Promise<any> {
    if (!this.enabled) {
      throw new Error('OpenMe 未启用')
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('metadata', JSON.stringify(metadata))

    const response = await fetch(`${this.config.endpoint}/upload`, {
      method: 'POST',
      headers: {
        'X-OpenMe-API-Key': this.config.apiKey,
        'X-OpenMe-User-ID': this.config.userId || ''
      },
      body: formData
    })

    return response.json()
  }

  /**
   * 下载文件
   */
  async download(fileId: string): Promise<Blob> {
    if (!this.enabled) {
      throw new Error('OpenMe 未启用')
    }

    const response = await fetch(`${this.config.endpoint}/files/${fileId}`, {
      headers: this.getHeaders()
    })

    return response.blob()
  }

  /**
   * 获取同步状态
   */
  async getSyncStatus(): Promise<any> {
    const response = await fetch(`${this.config.endpoint}/sync/status`, {
      headers: this.getHeaders()
    })

    return response.json()
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-OpenMe-App-ID': this.config.appId
    }

    // API Key 自包含用户信息，无需额外传递 User ID
    if (this.config.apiKey) {
      headers['X-OpenMe-API-Key'] = this.config.apiKey
    }

    // OAuth Token
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    return headers
  }
}

/**
 * React Hook
 */
export function useOpenMe(config: OpenMeConfig) {
  const [client] = useState(() => new OpenMeClient(config))
  const [enabled, setEnabled] = useState(false)
  const [loading, setLoading] = useState(false)

  const toggle = async () => {
    setLoading(true)
    try {
      if (enabled) {
        await client.disable()
        setEnabled(false)
      } else {
        await client.enable()
        setEnabled(true)
      }
    } catch (error) {
      console.error('Toggle OpenMe failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return {
    client,
    enabled,
    loading,
    toggle
  }
}

/**
 * React 组件
 */
export function OpenMeSwitch({ 
  client, 
  onEnable, 
  onDisable 
}: { 
  client: OpenMeClient
  onEnable?: () => void
  onDisable?: () => void
}) {
  const [enabled, setEnabled] = useState(client.enabled)

  const handleToggle = async () => {
    if (enabled) {
      await client.disable()
      setEnabled(false)
      onDisable?.()
    } else {
      await client.enable()
      setEnabled(true)
      onEnable?.()
    }
  }

  return (
    <div className="openme-switch">
      <label className="switch">
        <input 
          type="checkbox" 
          checked={enabled}
          onChange={handleToggle}
        />
        <span className="slider"></span>
      </label>
      <div className="status">
        <span className="icon">🔗</span>
        <span className="text">OpenMe 增强</span>
        {enabled && <span className="badge">已连接</span>}
      </div>
    </div>
  )
}
```

## Python SDK

```python
# openme_sdk/__init__.py

import requests
from typing import Optional, Dict, List, Any
from dataclasses import dataclass

@dataclass
class OpenMeConfig:
    api_key: str
    app_id: str
    endpoint: str = "https://api.openme.ai/v1"

class OpenMeClient:
    def __init__(self, config: OpenMeConfig):
        self.config = config
        self.enabled = False
        self.session = requests.Session()
        self.session.headers.update(self._get_headers())

    def _get_headers(self) -> Dict[str, str]:
        headers = {
            "Content-Type": "application/json",
            "X-OpenMe-App-ID": self.config.app_id
        }
        
        # API Key 自包含用户信息
        if self.config.api_key:
            headers["X-OpenMe-API-Key"] = self.config.api_key
            
        return headers

    def check_auth(self) -> bool:
        """检查授权状态"""
        try:
            response = self.session.get(f"{self.config.endpoint}/auth/check")
            return response.ok
        except:
            return False

    def enable(self) -> None:
        """启用 OpenMe 连接"""
        if not self.check_auth():
            raise Exception("未授权，请先完成授权流程")
        self.enabled = True

    def disable(self) -> None:
        """禁用 OpenMe 连接"""
        self.enabled = False

    def query(
        self,
        query: str,
        sources: Optional[List[str]] = None,
        time_range: str = "30d",
        max_results: int = 10,
        include_context: bool = True
    ) -> Optional[Dict[str, Any]]:
        """查询个人数据"""
        if not self.enabled:
            return None

        response = self.session.post(
            f"{self.config.endpoint}/query",
            json={
                "query": query,
                "sources": sources,
                "timeRange": time_range,
                "maxResults": max_results,
                "includeContext": include_context
            }
        )
        response.raise_for_status()
        return response.json()

    def get_profile(self, fields: Optional[List[str]] = None) -> Optional[Dict[str, Any]]:
        """获取用户画像"""
        if not self.enabled:
            return None

        response = self.session.get(f"{self.config.endpoint}/profile")
        response.raise_for_status()
        return response.json()

    def save(
        self,
        content: Dict[str, Any],
        target: Dict[str, Any]
    ) -> Dict[str, Any]:
        """保存内容"""
        if not self.enabled:
            raise Exception("OpenMe 未启用")

        response = self.session.post(
            f"{self.config.endpoint}/save",
            json={
                "content": content,
                "target": target
            }
        )
        response.raise_for_status()
        return response.json()

    def upload(
        self,
        file_path: str,
        metadata: Dict[str, Any]
    ) -> Dict[str, Any]:
        """上传文件"""
        if not self.enabled:
            raise Exception("OpenMe 未启用")

        with open(file_path, 'rb') as f:
            files = {'file': f}
            data = {'metadata': str(metadata)}
            
            response = self.session.post(
                f"{self.config.endpoint}/upload",
                files=files,
                data=data
            )
        
        response.raise_for_status()
        return response.json()

    def download(self, file_id: str, save_path: str) -> None:
        """下载文件"""
        if not self.enabled:
            raise Exception("OpenMe 未启用")

        response = self.session.get(f"{self.config.endpoint}/files/{file_id}")
        response.raise_for_status()
        
        with open(save_path, 'wb') as f:
            f.write(response.content)

    def get_sync_status(self) -> Dict[str, Any]:
        """获取同步状态"""
        response = self.session.get(f"{self.config.endpoint}/sync/status")
        response.raise_for_status()
        return response.json()


# 使用示例
if __name__ == "__main__":
    # 初始化客户端
    client = OpenMeClient(OpenMeConfig(
        api_key="ocp_live_u7x9k2m_k12345_a1b2c3d4e5f6g7h8i9j0",
        app_id="your-app-id"
    ))

    # 启用 OpenMe
    client.enable()

    # 查询数据
    results = client.query(
        query="我最近在研究什么？",
        sources=["notion", "github"],
        max_results=5
    )

    print(results)

    # 保存内容
    client.save(
        content={
            "type": "text",
            "data": "这是 AI 生成的内容",
            "metadata": {
                "title": "AI 对话记录",
                "tags": ["ai", "conversation"]
            }
        },
        target={
            "destination": "notion",
            "folder": "AI Generated",
            "autoClassify": True
        }
    )
```

## Go SDK

```go
// openme/client.go

package openme

import (
    "bytes"
    "encoding/json"
    "fmt"
    "io"
    "net/http"
)

type Config struct {
    APIKey   string
    AppID    string
    Endpoint string
}

type Client struct {
    config  Config
    client  *http.Client
    Enabled bool
}

func NewClient(config Config) *Client {
    if config.Endpoint == "" {
        config.Endpoint = "https://api.openme.ai/v1"
    }
    
    return &Client{
        config:  config,
        client:  &http.Client{},
        Enabled: false,
    }
}

func (c *Client) CheckAuth() (bool, error) {
    req, err := http.NewRequest("GET", c.config.Endpoint+"/auth/check", nil)
    if err != nil {
        return false, err
    }
    
    c.setHeaders(req)
    resp, err := c.client.Do(req)
    if err != nil {
        return false, err
    }
    defer resp.Body.Close()
    
    return resp.StatusCode == http.StatusOK, nil
}

func (c *Client) Enable() error {
    authorized, err := c.CheckAuth()
    if err != nil {
        return err
    }
    if !authorized {
        return fmt.Errorf("未授权")
    }
    c.Enabled = true
    return nil
}

func (c *Client) Disable() {
    c.Enabled = false
}

type QueryOptions struct {
    Query          string   `json:"query"`
    Sources        []string `json:"sources,omitempty"`
    TimeRange      string   `json:"timeRange,omitempty"`
    MaxResults     int      `json:"maxResults,omitempty"`
    IncludeContext bool     `json:"includeContext,omitempty"`
}

func (c *Client) Query(opts QueryOptions) (map[string]interface{}, error) {
    if !c.Enabled {
        return nil, nil
    }
    
    body, err := json.Marshal(opts)
    if err != nil {
        return nil, err
    }
    
    req, err := http.NewRequest("POST", c.config.Endpoint+"/query", bytes.NewBuffer(body))
    if err != nil {
        return nil, err
    }
    
    c.setHeaders(req)
    resp, err := c.client.Do(req)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    
    var result map[string]interface{}
    if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
        return nil, err
    }
    
    return result, nil
}

func (c *Client) setHeaders(req *http.Request) {
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("X-OpenMe-API-Key", c.config.APIKey)
    req.Header.Set("X-OpenMe-App-ID", c.config.AppID)
}
```

---

© 2024 OpenMe. All rights reserved.
