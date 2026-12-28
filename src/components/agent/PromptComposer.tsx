import { useState } from 'react'
import { Send } from 'lucide-react'
import { useAgentStore } from '../../stores/agentStore'

export default function PromptComposer() {
  const [text, setText] = useState('')
  const { addMessage, setThinking, isThinking, addAsset } = useAgentStore()

  const handleSend = async () => {
    const value = text.trim()
    if (!value || isThinking) return

    addMessage({ role: 'user', content: value })
    setText('')
    setThinking(true)

    // Simulated agent response (replace later with real LLM / Comfy API)
    setTimeout(() => {
      const lower = value.toLowerCase()

      if (lower.includes('generate') || lower.includes('image') || lower.includes('create')) {
        addMessage({
          role: 'assistant',
          content:
            'I would normally queue a workflow here. For Phase 2 this is a simulated response. In Phase 3 we can connect a real backend or LLM.',
        })
        // Fake asset for demo
        addAsset({
          name: `generated-${Date.now()}.png`,
          url: 'https://placehold.co/512x512/1c1c1f/0b8ce9?text=Generated',
          type: 'image',
          source: 'agent',
        })
      } else if (lower.includes('workflow') || lower.includes('node')) {
        addMessage({
          role: 'assistant',
          content:
            'You can add nodes from the left sidebar and connect them on the canvas. Use Save to export the current graph as JSON.',
        })
      } else {
        addMessage({
          role: 'assistant',
          content: `Got it: "${value}". Tell me more about the style, characters, or workflow you want and I can help shape it.`,
        })
      }

      setThinking(false)
    }, 900)
  }

  return (
    <div className="border-t border-border p-3">
      <div className="flex gap-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
          placeholder="Describe what you want to create..."
          rows={2}
          className="flex-1 resize-none rounded-md border border-border bg-surface-2 px-3 py-2 text-xs text-white placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || isThinking}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-white transition hover:bg-accent/90 disabled:opacity-40"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}