import { Play, Save, FolderOpen, Plus } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="flex h-12 items-center justify-between border-b border-border bg-surface px-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold tracking-tight text-white">
          Comfy Studio
        </span>
        <span className="rounded bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
          Phase 1
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-3 py-1.5 text-xs text-white/80 transition hover:bg-border">
          <FolderOpen size={14} />
          Open
        </button>
        <button className="flex items-center gap-1.5 rounded-md border border-border bg-surface-2 px-3 py-1.5 text-xs text-white/80 transition hover:bg-border">
          <Save size={14} />
          Save
        </button>
        <button className="flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:bg-accent/90">
          <Play size={14} />
          Queue
        </button>
      </div>
    </header>
  )
}