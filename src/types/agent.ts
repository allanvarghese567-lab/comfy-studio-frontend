export type MessageRole = 'user' | 'assistant' | 'system'

export interface AgentMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: number
  assets?: string[] // image urls or placeholders
}

export interface GeneratedAsset {
  id: string
  name: string
  url: string
  type: 'image' | 'video'
  createdAt: number
  source?: string // e.g. "agent" | "preview"
}