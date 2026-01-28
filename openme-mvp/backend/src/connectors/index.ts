import { NotionConnector } from './notion'
import { GitHubConnector } from './github'
import { EmailConnector } from './email'
import { FeishuConnector } from './feishu'
import { DingTalkConnector } from './dingtalk'
import { WeComConnector } from './wecom'
import { BaiduPanConnector } from './baidupan'

const connectors = {
  notion: new NotionConnector(),
  github: new GitHubConnector(),
  email: new EmailConnector(),
  gmail: new EmailConnector(),
  outlook: new EmailConnector(),
  feishu: new FeishuConnector(),
  dingtalk: new DingTalkConnector(),
  wecom: new WeComConnector(),
  baidupan: new BaiduPanConnector()
}

export function getConnector(type: string) {
  return connectors[type as keyof typeof connectors]
}

export { NotionConnector, GitHubConnector, EmailConnector, FeishuConnector, DingTalkConnector, WeComConnector, BaiduPanConnector }
