export type NodeType = 'loadImage' | 'ksampler' | 'preview' | 'saveImage' | 'textEncode'

export interface WorkflowNodeData {
  label: string
  type: NodeType
  values?: Record<string, any>
}