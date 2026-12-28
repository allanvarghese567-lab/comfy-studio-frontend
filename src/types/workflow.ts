export type NodeType =
  | 'loadImage'
  | 'ksampler'
  | 'preview'
  | 'saveImage'
  | 'textEncode'
  | 'emptyLatent'
  | 'vaeDecode'

export interface WorkflowNodeData {
  label: string
  type: NodeType
  values?: {
    prompt?: string
    negative?: string
    steps?: number
    cfg?: number
    seed?: number
    width?: number
    height?: number
    filename?: string
    [key: string]: any
  }
}