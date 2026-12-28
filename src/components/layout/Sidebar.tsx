import { useWorkflowStore } from '../../stores/workflowStore'
import { WorkflowNodeData } from '../../types/workflow'
import { Node } from '@xyflow/react'

const nodeTemplates: { type: WorkflowNodeData['type']; label: string }[] = [
  { type: 'loadImage', label: 'Load Image' },
  { type: 'textEncode', label: 'CLIP Text Encode' },
  { type: 'ksampler', label: 'KSampler' },
  { type: 'preview', label: 'Preview Image' },
  { type: 'saveImage', label: 'Save Image' },
]

export default function Sidebar() {
  const addNode = useWorkflowStore((s) => s.addNode)

  const handleAdd = (template: (typeof nodeTemplates)[0]) => {
    const id = `${template.type}-${Date.now()}`
    const newNode: Node<WorkflowNodeData> = {
      id,
      type: 'custom',
      position: {
        x: 120 + Math.random() * 180,
        y: 80 + Math.random() * 220,
      },
      data: {
        label: template.label,
        type: template.type,
      },
    }
    addNode(newNode)
  }

  return (
    <aside className="flex w-52 flex-col border-r border-border bg-surface">
      <div className="border-b border-border px-3 py-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
          Nodes
        </h2>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto p-2">
        {nodeTemplates.map((t) => (
          <button
            key={t.type}
            onClick={() => handleAdd(t)}
            className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs text-white/80 transition hover:bg-surface-2"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="border-t border-border p-3 text-[10px] leading-relaxed text-muted">
        Click to add nodes.<br />
        Connect handles to build a graph.<br />
        Use Save to export JSON.
      </div>
    </aside>
  )
}