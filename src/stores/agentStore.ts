import { create } from 'zustand'
import { AgentMessage, GeneratedAsset } from '../types/agent'

interface AgentState {
  messages: AgentMessage[]
  assets: GeneratedAsset[]
  isThinking: boolean
  addMessage: (msg: Omit<AgentMessage, 'id' | 'timestamp'>) => void
  setThinking: (v: boolean) => void
  addAsset: (asset: Omit<GeneratedAsset, 'id' | 'createdAt'>) => void
  clearChat: () => void
}

export const useAgentStore = create<AgentState>((set) => ({
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hi! I can help you build workflows, generate images, or refine your graph. Describe what you want to create.',
      timestamp: Date.now(),
    },
  ],
  assets: [],
  isThinking: false,
  addMessage: (msg) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...msg,
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: Date.now(),
        },
      ],
    })),
  setThinking: (v) => set({ isThinking: v }),
  addAsset: (asset) =>
    set((state) => ({
      assets: [
        {
          ...asset,
          id: `asset-${Date.now()}`,
          createdAt: Date.now(),
        },
        ...state.assets,
      ],
    })),
  clearChat: () =>
    set({
      messages: [
        {
          id: 'welcome',
          role: 'assistant',
          content: 'Chat cleared. How can I help you now?',
          timestamp: Date.now(),
        },
      ],
    }),
}))