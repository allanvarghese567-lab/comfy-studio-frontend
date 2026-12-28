import { useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { useWorkflowStore } from '../../stores/workflowStore'
import CustomNode from './CustomNode'

const nodeTypes: NodeTypes = {
  custom: CustomNode,
}

export default function WorkflowCanvas() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = useWorkflowStore()

  const defaultEdgeOptions = useMemo(
    () => ({
      animated: true,
      style: { stroke: '#0b8ce9', strokeWidth: 2 },
    }),
    []
  )

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        multiSelectionKeyCode="Shift"
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#2a2a2e"
        />
        <Controls />
        <MiniMap
          nodeColor="#1c1c1f"
          maskColor="rgba(0,0,0,0.6)"
          style={{ backgroundColor: '#141416' }}
        />
      </ReactFlow>
    </div>
  )
}