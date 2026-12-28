import { useRef, useEffect } from 'react'
import { useAgentStore } from '../../stores/agentStore'
import PromptComposer from './PromptComposer'
import { Bot, User, Trash2 } from 'lucide-react'

export default function AgentPanel() {
  const { messages, isThinking, clearChat } = useAgentStore()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  return (
    <div className="flex h-full w-80 flex-col border-l border-border bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <div className="flex items-center gap-2">
          <Bot size={16} className="text-accent" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            Agent
          </span>
        </div>
        <button
          onClick={clearChat}
          className="rounded p-1 text-muted transition hover:bg-surface-2 hover:text-white"
          title="Clear chat"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${
              msg.role === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                msg.role === 'user'
                  ? 'bg-accent/20 text-accent'
                  : 'bg-surface-2 text-muted'
              }`}
            >
              {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-accent/15 text-white'
                  : 'bg-surface-2 text-white/90'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-2">
              <Bot size={14} className="text-muted" />
            </div>
            <div className="rounded-lg bg-surface-2 px-3 py-2 text-xs text-muted">
              Thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <PromptComposer />
    </div>
  )
}