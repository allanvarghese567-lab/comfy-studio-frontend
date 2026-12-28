import { memo } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'
import { WorkflowNodeData } from '../../types/workflow'
import { cn } from '../../lib/utils'

const typeColors: Record<string, string> = {
  loadImage: 'border-blue-500',
  ksampler: 'border-purple-500',
  preview: 'border-green-500',
  saveImage: 'border-emerald-500',
  textEncode: 'border-yellow-500',
}

function CustomNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  const borderColor = typeColors[data.type] || 'border-border'

  return (
    <div
      className={cn(
        'min-w-[180px] rounded-lg border-2 bg-surface-2 shadow-lg',
        borderColor,
        selected && 'ring-2 ring-accent ring-offset-2 ring-offset-background'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="text-xs font-medium text-white/90">{data.label}</span>
        <span className="text-[10px] uppercase tracking-wider text-muted">{data.type}</span>
      </div>

      {/* Body */}
      <div className="px-3 py-2 text-xs text-muted">
        {data.type === 'ksampler' && (
          <div className="space-y-1">
            <div>Steps: 20</div>
            <div>CFG: 7.0</div>
          </div>
        )}
        {data.type === 'textEncode' && <div>Positive prompt</div>}
        {data.type === 'loadImage' && <div>Select image...</div>}
        {data.type === 'preview' && <div>Output preview</div>}
        {data.type === 'saveImage' && <div>Save to disk</div>}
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