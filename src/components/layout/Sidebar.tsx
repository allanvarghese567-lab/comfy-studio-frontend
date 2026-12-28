import { useWorkflowStore } from '../../stores/workflowStore'
import { WorkflowNodeData, NodeType } from '../../types/workflow'
import { Node } from '@xyflow/react'

const categories: {
  name: string
  items: { type: NodeType; label: string; defaults?: WorkflowNodeData['values'] }[]
}[] = [
  {
    name: 'Input',
    items: [
      { type: 'loadImage', label: 'Load Image' },
      { type: 'textEncode', label: 'CLIP Text Encode', defaults: { prompt: '' } },
      { type: 'emptyLatent', label: 'Empty Latent', defaults: { width: 512, height: 512 } },
    ],
  },
  {
    name: 'Sampling',
    items: [
      {
        type: 'ksampler',
        label: 'KSampler',
        defaults: { steps: 20, cfg: 7, seed: -1 },
      },
    ],
  },
  {
    name: 'Output',
    items: [
      { type: 'vaeDecode', label: 'VAE Decode' },
      { type: 'preview', label: 'Preview Image' },
      { type: 'saveImage', label: 'Save Image', defaults: { filename: 'ComfyUI' } },
    ],
  },
]

export default function Sidebar() {
  const addNode = useWorkflowStore((s) => s.addNode)

  const handleAdd = (item: (typeof categories)[0]['items'][0]) => {
    const id = `${item.type}-${Date.now()}`
    const newNode: Node<WorkflowNodeData> = {
      id,
      type: 'custom',
      position: {
        x: 100 + Math.random() * 200,
        y: 80 + Math.random() * 180,
      },
      data: {
        label: item.label,
        type: item.type,
        values: item.defaults || {},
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

      <div className="flex-1 space-y-4 overflow-y-auto p-2">
        {categories.map((cat) => (
          <div key={cat.name}>
            <div className="mb-1 px-1 text-[10px] font-semibold uppercase tracking-wider text-muted/70">
              {cat.name}
            </div>
            <div className="space-y-0.5">
              {cat.items.map((item) => (
                <button
                  key={item.type}
                  onClick={() => handleAdd(item)}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-white/80 transition hover:bg-surface-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border p-3 text-[10px] leading-relaxed text-muted">
        <p>Del → delete selected</p>
        <p>Ctrl+S → save locally</p>
        <p>Click + connect nodes</p>
      </div>
    </aside>
  )
}