import { useRef, useState } from 'react'
import { Play, Save, FolderOpen } from 'lucide-react'
import { useWorkflowStore } from '../../stores/workflowStore'
import { useGitHubStore } from '../../stores/githubStore'
import { useAgentStore } from '../../stores/agentStore'
import {
  exportWorkflow,
  downloadWorkflow,
  saveToLocalStorage,
  loadWorkflowFromFile,
} from '../workflow/workflowIO'

export default function TopBar() {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore()
  const { user } = useGitHubStore()
  const addAsset = useAgentStore((s) => s.addAsset)
  const addMessage = useAgentStore((s) => s.addMessage)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')
  const [queuing, setQueuing] = useState(false)

  const handleSave = () => {
    const name = prompt('Workflow name:', 'My Workflow') || 'Untitled Workflow'
    const workflow = exportWorkflow(nodes, edges, name)
    saveToLocalStorage(workflow)
    downloadWorkflow(workflow)
    setStatus('Saved & downloaded')
    setTimeout(() => setStatus(''), 2000)
  }

  const handleOpen = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const workflow = await loadWorkflowFromFile(file)
      setNodes(workflow.nodes || [])
      setEdges(workflow.edges || [])
      setStatus(`Loaded: ${workflow.name}`)
      setTimeout(() => setStatus(''), 2500)
    } catch {
      setStatus('Failed to load file')
      setTimeout(() => setStatus(''), 2500)
    }
    e.target.value = ''
  }

  const handleQueue = () => {
    if (nodes.length === 0) {
      setStatus('Add some nodes first')
      setTimeout(() => setStatus(''), 2000)
      return
    }
    setQueuing(true)
    setStatus('Queueing...')
    addMessage({
      role: 'assistant',
      content: `Queued workflow with ${nodes.length} nodes. (Simulated execution)`,
    })

    // Simulate a short run and produce a placeholder asset
    setTimeout(() => {
      addAsset({
        name: `preview-${Date.now()}.png`,
        url: `https://placehold.co/512x512/1c1c1f/0b8ce9?text=Queue+Result`,
        type: 'image',
        source: 'queue',
      })
      setQueuing(false)
      setStatus('Done')
      setTimeout(() => setStatus(''), 2000)
    }, 1400)
  }

  return (
    <header className="flex h-12 items-center justify-between border-b border-border bg-surface px-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold tracking-tight text-white">
          Comfy Studio
        </span>
        <span className="rounded bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
          Phase 4
        </span>
        {user && (
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <img src={user.avatar_url} className="h-4 w-4 rounded-full" alt="" />
            {user.login}
          </span>
        )}
        {status && <span className="text-xs text-accent">{status}</span>}
      </div>

      <div className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleFileChange}
        />

        <button
          onClick={handleOpen}
          className="flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-3 py-1.5 text-xs text-white/80 transition hover:bg-border"
        >
          <FolderOpen size={14} />
          Open
        </button>

        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-3 py-1.5 text-xs text-white/80 transition hover:bg-border"
        >
          <Save size={14} />
          Save
        </button>

        <button
          onClick={handleQueue}
          disabled={queuing}
          className="flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:bg-accent/90 disabled:opacity-60"
        >
          <Play size={14} />
          {queuing ? 'Running...' : 'Queue'}
        </button>
      </div>
    </header>
  )
}