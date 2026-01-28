# OpenMe 用户私钥配置指南

## 🔑 私钥（主密钥）存储位置

### 核心原则：私钥永不上传服务器！

```
❌ 不存储在：
   - OpenMe 服务器
   - 云端数据库
   - 任何远程服务器

✅ 只存储在：
   - 用户本地设备
   - 用户自己的密码管理器
   - 用户自己的硬件密钥
```

## 📱 不同平台的存储方案

### 1. Web 浏览器

```javascript
// 方案 A：浏览器本地存储（加密）
class BrowserKeyStorage {
  // 保存主密钥（用密码加密）
  static save(masterKey: Buffer, password: string) {
    // 1. 用密码加密主密钥
    const encrypted = this.encryptWithPassword(
      masterKey.toString('hex'),
      password
    )
    
    // 2. 存储到 localStorage（加密后）
    localStorage.setItem('openme_master_key', encrypted)
    
    // 3. 可选：同时存储到 IndexedDB（更大容量）
    await this.saveToIndexedDB(encrypted)
  }
  
  // 读取主密钥
  static load(password: string): Buffer | null {
    const encrypted = localStorage.getItem('openme_master_key')
    if (!encrypted) return null
    
    try {
      const decrypted = this.decryptWithPassword(encrypted, password)
      return Buffer.from(decrypted, 'hex')
    } catch {
      return null
    }
  }
  
  // 清除主密钥
  static clear() {
    localStorage.removeItem('openme_master_key')
    sessionStorage.clear()
  }
}

// 使用示例
async function login(email: string, password: string) {
  // 1. 尝试从本地加载
  let masterKey = BrowserKeyStorage.load(password)
  
  if (!masterKey) {
    // 2. 如果本地没有，从服务器恢复
    const { salt, encryptedDEK } = await api.getLoginInfo(email)
    
    // 3. 从密码派生主密钥
    masterKey = crypto.pbkdf2Sync(
      password,
      Buffer.concat([Buffer.from(salt, 'hex'), Buffer.from(email)]),
      100000,
      32,
      'sha256'
    )
    
    // 4. 保存到本地
    BrowserKeyStorage.save(masterKey, password)
  }
  
  return masterKey
}
```

### 2. 移动应用（iOS/Android）

```javascript
// 方案 B：系统密钥链（最安全）
import * as Keychain from 'react-native-keychain'
import * as SecureStore from 'expo-secure-store'

class MobileKeyStorage {
  // iOS Keychain / Android Keystore
  static async save(masterKey: Buffer, userId: string) {
    // 使用系统级加密存储
    await Keychain.setGenericPassword(
      userId,
      masterKey.toString('hex'),
      {
        service: 'com.openme.masterkey',
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE
      }
    )
  }
  
  static async load(userId: string): Promise<Buffer | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: 'com.openme.masterkey'
      })
      
      if (credentials && credentials.username === userId) {
        return Buffer.from(credentials.password, 'hex')
      }
    } catch (error) {
      console.error('Failed to load key:', error)
    }
    
    return null
  }
  
  static async clear() {
    await Keychain.resetGenericPassword({
      service: 'com.openme.masterkey'
    })
  }
}

// 使用示例
async function mobileLogin(email: string, password: string) {
  const userId = await api.getUserId(email)
  
  // 1. 尝试从系统密钥链加载
  let masterKey = await MobileKeyStorage.load(userId)
  
  if (!masterKey) {
    // 2. 从密码派生
    const { salt } = await api.getLoginInfo(email)
    masterKey = crypto.pbkdf2Sync(
      password,
      Buffer.concat([Buffer.from(salt, 'hex'), Buffer.from(email)]),
      100000,
      32,
      'sha256'
    )
    
    // 3. 保存到系统密钥链
    await MobileKeyStorage.save(masterKey, userId)
  }
  
  return masterKey
}
```

### 3. 桌面应用（Electron）

```javascript
// 方案 C：系统密钥管理器
import keytar from 'keytar'

class DesktopKeyStorage {
  private static SERVICE_NAME = 'OpenMe'
  
  // 保存到系统密钥管理器
  static async save(masterKey: Buffer, userId: string) {
    await keytar.setPassword(
      this.SERVICE_NAME,
      userId,
      masterKey.toString('hex')
    )
  }
  
  // 从系统密钥管理器读取
  static async load(userId: string): Promise<Buffer | null> {
    const key = await keytar.getPassword(this.SERVICE_NAME, userId)
    return key ? Buffer.from(key, 'hex') : null
  }
  
  // 清除
  static async clear(userId: string) {
    await keytar.deletePassword(this.SERVICE_NAME, userId)
  }
}

// macOS: 存储在 Keychain
// Windows: 存储在 Credential Manager
// Linux: 存储在 Secret Service API (gnome-keyring)
```

### 4. 命令行工具（CLI）

```javascript
// 方案 D：配置文件（加密）
import os from 'os'
import path from 'path'
import fs from 'fs'

class CLIKeyStorage {
  private static CONFIG_DIR = path.join(os.homedir(), '.openme')
  private static KEY_FILE = path.join(this.CONFIG_DIR, 'key.enc')
  
  // 保存到配置文件
  static save(masterKey: Buffer, password: string) {
    // 1. 确保目录存在
    if (!fs.existsSync(this.CONFIG_DIR)) {
      fs.mkdirSync(this.CONFIG_DIR, { mode: 0o700 })
    }
    
    // 2. 用密码加密主密钥
    const encrypted = this.encryptWithPassword(
      masterKey.toString('hex'),
      password
    )
    
    // 3. 写入文件（权限 600）
    fs.writeFileSync(this.KEY_FILE, encrypted, { mode: 0o600 })
  }
  
  // 从配置文件读取
  static load(password: string): Buffer | null {
    if (!fs.existsSync(this.KEY_FILE)) {
      return null
    }
    
    try {
      const encrypted = fs.readFileSync(this.KEY_FILE, 'utf8')
      const decrypted = this.decryptWithPassword(encrypted, password)
      return Buffer.from(decrypted, 'hex')
    } catch {
      return null
    }
  }
  
  // 清除
  static clear() {
    if (fs.existsSync(this.KEY_FILE)) {
      fs.unlinkSync(this.KEY_FILE)
    }
  }
}

// 使用示例
// ~/.openme/key.enc
```

## 🔐 高级配置选项

### 选项 1：硬件密钥（最安全）

```javascript
// 使用 YubiKey 等硬件密钥
import { WebAuthn } from '@simplewebauthn/browser'

class HardwareKeyStorage {
  // 注册硬件密钥
  static async register(masterKey: Buffer) {
    // 1. 生成挑战
    const challenge = crypto.randomBytes(32)
    
    // 2. 使用 WebAuthn 注册
    const credential = await WebAuthn.startRegistration({
      challenge: challenge.toString('base64'),
      rp: {
        name: 'OpenMe',
        id: 'openme.ai'
      },
      user: {
        id: crypto.randomBytes(16).toString('base64'),
        name: 'user@example.com',
        displayName: 'User'
      }
    })
    
    // 3. 用硬件密钥加密主密钥
    const encrypted = await this.encryptWithHardwareKey(
      masterKey,
      credential
    )
    
    // 4. 存储加密后的主密钥
    localStorage.setItem('openme_hw_encrypted_key', encrypted)
    
    return credential.id
  }
  
  // 使用硬件密钥解密
  static async unlock(credentialId: string): Promise<Buffer> {
    const encrypted = localStorage.getItem('openme_hw_encrypted_key')
    
    // 1. 请求硬件密钥认证
    const assertion = await WebAuthn.startAuthentication({
      challenge: crypto.randomBytes(32).toString('base64'),
      allowCredentials: [{
        id: credentialId,
        type: 'public-key'
      }]
    })
    
    // 2. 解密主密钥
    const masterKey = await this.decryptWithHardwareKey(
      encrypted,
      assertion
    )
    
    return masterKey
  }
}
```

### 选项 2：密码管理器集成

```javascript
// 集成 1Password、Bitwarden 等
class PasswordManagerIntegration {
  // 导出到密码管理器
  static exportToPasswordManager(masterKey: Buffer, userId: string) {
    // 生成安全的导出格式
    const exportData = {
      service: 'OpenMe',
      username: userId,
      password: masterKey.toString('hex'),
      notes: 'OpenMe Master Key - DO NOT SHARE',
      url: 'https://openme.ai'
    }
    
    // 生成 1Password 格式
    const onePasswordFormat = {
      title: 'OpenMe Master Key',
      fields: [
        { name: 'username', value: userId },
        { name: 'password', value: masterKey.toString('hex'), type: 'concealed' }
      ],
      sections: [
        {
          name: 'Security',
          fields: [
            { name: 'Warning', value: 'Never share this key with anyone' }
          ]
        }
      ]
    }
    
    return onePasswordFormat
  }
  
  // 从密码管理器导入
  static importFromPasswordManager(data: any): Buffer {
    const masterKeyHex = data.fields.find(f => f.name === 'password').value
    return Buffer.from(masterKeyHex, 'hex')
  }
}
```

### 选项 3：多设备同步（端到端加密）

```javascript
// 通过 iCloud Keychain / Google Password Manager 同步
class CrossDeviceSync {
  // 加密后同步到云端
  static async syncToCloud(masterKey: Buffer, devicePassword: string) {
    // 1. 用设备密码加密主密钥
    const encrypted = this.encryptWithPassword(
      masterKey.toString('hex'),
      devicePassword
    )
    
    // 2. 上传到用户的云端密钥链（端到端加密）
    await this.uploadToCloudKeychain(encrypted)
  }
  
  // 从云端恢复
  static async syncFromCloud(devicePassword: string): Promise<Buffer | null> {
    // 1. 从云端下载加密的主密钥
    const encrypted = await this.downloadFromCloudKeychain()
    
    if (!encrypted) return null
    
    // 2. 用设备密码解密
    try {
      const decrypted = this.decryptWithPassword(encrypted, devicePassword)
      return Buffer.from(decrypted, 'hex')
    } catch {
      return null
    }
  }
  
  private static async uploadToCloudKeychain(data: string) {
    // iOS: iCloud Keychain
    // Android: Google Password Manager
    // 使用系统 API，端到端加密
  }
}
```

## 🎯 推荐配置方案

### 个人用户（Web）

```javascript
// 配置步骤
async function setupPersonalUser() {
  // 1. 注册时生成主密钥
  const masterKey = await generateMasterKey(email, password)
  
  // 2. 保存到浏览器本地存储（加密）
  BrowserKeyStorage.save(masterKey, password)
  
  // 3. 可选：导出到密码管理器备份
  const backup = PasswordManagerIntegration.exportToPasswordManager(
    masterKey,
    userId
  )
  
  console.log('请将以下内容保存到您的密码管理器：')
  console.log(JSON.stringify(backup, null, 2))
}
```

### 企业用户（桌面应用）

```javascript
// 配置步骤
async function setupEnterpriseUser() {
  // 1. 生成主密钥
  const masterKey = await generateMasterKey(email, password)
  
  // 2. 保存到系统密钥管理器
  await DesktopKeyStorage.save(masterKey, userId)
  
  // 3. 可选：使用硬件密钥
  const credentialId = await HardwareKeyStorage.register(masterKey)
  
  console.log('硬件密钥已注册:', credentialId)
}
```

### 开发者（CLI）

```javascript
// 配置步骤
async function setupDeveloper() {
  // 1. 生成主密钥
  const masterKey = await generateMasterKey(email, password)
  
  // 2. 保存到配置文件
  CLIKeyStorage.save(masterKey, password)
  
  console.log('主密钥已保存到: ~/.openme/key.enc')
  console.log('文件权限: 600 (仅当前用户可读)')
}
```

## ⚙️ 用户界面配置

### 设置页面示例

```typescript
// React 组件
function SecuritySettings() {
  const [keyStatus, setKeyStatus] = useState<'loaded' | 'not_loaded'>('not_loaded')
  
  return (
    <div className="security-settings">
      <h2>密钥管理</h2>
      
      {/* 密钥状态 */}
      <div className="key-status">
        <span>主密钥状态:</span>
        <span className={keyStatus === 'loaded' ? 'success' : 'warning'}>
          {keyStatus === 'loaded' ? '✅ 已加载' : '⚠️ 未加载'}
        </span>
      </div>
      
      {/* 存储位置 */}
      <div className="storage-location">
        <h3>存储位置</h3>
        <select onChange={(e) => changeStorageMethod(e.target.value)}>
          <option value="browser">浏览器本地存储（推荐）</option>
          <option value="hardware">硬件密钥（最安全）</option>
          <option value="password-manager">密码管理器</option>
        </select>
      </div>
      
      {/* 备份选项 */}
      <div className="backup-options">
        <h3>备份选项</h3>
        <button onClick={exportToPasswordManager}>
          导出到密码管理器
        </button>
        <button onClick={showRecoveryPhrase}>
          显示恢复短语
        </button>
      </div>
      
      {/* 多设备同步 */}
      <div className="sync-options">
        <h3>多设备同步</h3>
        <label>
          <input type="checkbox" onChange={toggleCloudSync} />
          启用云端同步（端到端加密）
        </label>
      </div>
      
      {/* 安全提示 */}
      <div className="security-notice">
        <h3>⚠️ 重要提示</h3>
        <ul>
          <li>主密钥永远不会上传到 OpenMe 服务器</li>
          <li>请务必备份您的主密钥</li>
          <li>丢失主密钥将无法恢复数据</li>
          <li>不要与任何人分享您的主密钥</li>
        </ul>
      </div>
    </div>
  )
}
```

## 🔄 密钥恢复流程

```javascript
// 如果用户忘记密码或丢失密钥
class KeyRecovery {
  // 方案 1：恢复短语（推荐）
  static generateRecoveryPhrase(masterKey: Buffer): string[] {
    // 使用 BIP39 生成 12 个单词
    const mnemonic = bip39.entropyToMnemonic(masterKey.toString('hex'))
    return mnemonic.split(' ')
  }
  
  static recoverFromPhrase(phrase: string[]): Buffer {
    const mnemonic = phrase.join(' ')
    const entropy = bip39.mnemonicToEntropy(mnemonic)
    return Buffer.from(entropy, 'hex')
  }
  
  // 方案 2：恢复密钥（备用）
  static generateRecoveryKey(masterKey: Buffer): string {
    // 生成人类可读的恢复密钥
    return masterKey.toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '')
  }
  
  static recoverFromKey(recoveryKey: string): Buffer {
    const base64 = recoveryKey
      .replace(/-/g, '+')
      .replace(/_/g, '/')
    return Buffer.from(base64, 'base64')
  }
}

// 用户界面
function RecoverySetup() {
  const [recoveryPhrase, setRecoveryPhrase] = useState<string[]>([])
  
  const generatePhrase = async () => {
    const masterKey = await getCurrentMasterKey()
    const phrase = KeyRecovery.generateRecoveryPhrase(masterKey)
    setRecoveryPhrase(phrase)
  }
  
  return (
    <div>
      <h2>设置恢复短语</h2>
      <button onClick={generatePhrase}>生成恢复短语</button>
      
      {recoveryPhrase.length > 0 && (
        <div className="recovery-phrase">
          <p>⚠️ 请将以下 12 个单词按顺序抄写并妥善保管：</p>
          <div className="phrase-grid">
            {recoveryPhrase.map((word, index) => (
              <div key={index} className="phrase-word">
                <span className="word-number">{index + 1}.</span>
                <span className="word-text">{word}</span>
              </div>
            ))}
          </div>
          <p>⚠️ 使用这些单词可以在任何设备上恢复您的主密钥</p>
        </div>
      )}
    </div>
  )
}
```

## 📋 总结

### 私钥存储位置

| 平台 | 存储位置 | 安全级别 |
|------|---------|---------|
| Web | localStorage（加密） | ⭐⭐⭐ |
| iOS | Keychain | ⭐⭐⭐⭐⭐ |
| Android | Keystore | ⭐⭐⭐⭐⭐ |
| macOS | Keychain | ⭐⭐⭐⭐⭐ |
| Windows | Credential Manager | ⭐⭐⭐⭐ |
| Linux | Secret Service | ⭐⭐⭐⭐ |
| CLI | ~/.openme/key.enc | ⭐⭐⭐ |
| 硬件密钥 | YubiKey 等 | ⭐⭐⭐⭐⭐ |

### 核心原则

```
✅ 私钥永远在用户设备上
✅ 使用系统级安全存储
✅ 必须加密存储
✅ 提供备份和恢复机制
✅ 支持多设备同步（端到端加密）
```

---

© 2024 OpenMe. All rights reserved.
