import { memo, useCallback } from 'react'
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react'
import { WorkflowNodeData } from '../../types/workflow'
import { cn } from '../../lib/utils'

const typeColors: Record<string, string> = {
  loadImage: 'border-blue-500',
  textEncode: 'border-yellow-500',
  emptyLatent: 'border-pink-500',
  ksampler: 'border-purple-500',
  vaeDecode: 'border-orange-500',
  preview: 'border-green-500',
  saveImage: 'border-emerald-500',
}

function CustomNode({ id, data, selected }: NodeProps<WorkflowNodeData>) {
  const { setNodes } = useReactFlow()
  const borderColor = typeColors[data.type] || 'border-border'

  const updateValue = useCallback(
    (key: string, value: any) => {
      setNodes((nodes) =>
        nodes.map((n) =>
          n.id === id
            ? {
                ...n,
                data: {
                  ...n.data,
                  values: { ...n.data.values, [key]: value },
                },
              }
            : n
        )
      )
    },
    [id, setNodes]
  )

  const values = data.values || {}

  return (
    <div
      className={cn(
        'min-w-[200px] max-w-[260px] rounded-lg border-2 bg-surface-2 shadow-lg',
        borderColor,
        selected && 'ring-2 ring-accent ring-offset-2 ring-offset-background'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="text-xs font-medium text-white/90">{data.label}</span>
        <span className="text-[10px] uppercase tracking-wider text-muted">{data.type}</span>
      </div>

      {/* Body - widgets */}
      <div className="space-y-2 px-3 py-2 text-xs">
        {data.type === 'textEncode' && (
          <>
            <label className="block text-[10px] text-muted">Prompt</label>
            <textarea
              value={values.prompt || ''}
              onChange={(e) => updateValue('prompt', e.target.value)}
              rows={3}
              className="w-full resize-none rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
              placeholder="positive prompt..."
            />
          </>
        )}

        {data.type === 'ksampler' && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-muted">Steps</label>
              <input
                type="number"
                value={values.steps ?? 20}
                onChange={(e) => updateValue('steps', Number(e.target.value))}
                className="w-full rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-muted">CFG</label>
              <input
                type="number"
                step="0.5"
                value={values.cfg ?? 7}
                onChange={(e) => updateValue('cfg', Number(e.target.value))}
                className="w-full rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[10px] text-muted">Seed</label>
              <input
                type="number"
                value={values.seed ?? -1}
                onChange={(e) => updateValue('seed', Number(e.target.value))}
                className="w-full rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        )}

        {data.type === 'emptyLatent' && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-muted">Width</label>
              <input
                type="number"
                value={values.width ?? 512}
                onChange={(e) => updateValue('width', Number(e.target.value))}
                className="w-full rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-muted">Height</label>
              <input
                type="number"
                value={values.height ?? 512}
                onChange={(e) => updateValue('height', Number(e.target.value))}
                className="w-full rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        )}

        {data.type === 'saveImage' && (
          <div>
            <label className="block text-[10px] text-muted">Filename</label>
            <input
              type="text"
              value={values.filename || 'ComfyUI'}
              onChange={(e) => updateValue('filename', e.target.value)}
              className="w-full rounded border border-border bg-background px-2 py-1 text-[11px] text-white focus:border-accent focus:outline-none"
            />
          </div>
        )}

        {data.type === 'loadImage' && (
          <div className="text-muted">Select image...</div>
        )}

        {data.type === 'preview' && (
          <div className="text-muted">Output preview</div>
        )}

        {data.type === 'vaeDecode' && (
          <div className="text-muted">Latent → Image</div>
        )}
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-background !bg-accent"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-background !bg-accent"
      />
    </div>
  )
}

export default memo(CustomNode)