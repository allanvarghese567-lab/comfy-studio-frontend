import { Node, Edge } from '@xyflow/react'
import { WorkflowNodeData } from '../../types/workflow'

export interface WorkflowJSON {
  version: number
  name: string
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
  createdAt: string
}

export function exportWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[],
  name = 'Untitled Workflow'
): WorkflowJSON {
  return {
    version: 1,
    name,
    nodes,
    edges,
    createdAt: new Date().toISOString(),
  }
}

export function downloadWorkflow(workflow: WorkflowJSON) {
  const blob = new Blob([JSON.stringify(workflow, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${workflow.name.replace(/\s+/g, '_').toLowerCase()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function saveToLocalStorage(workflow: WorkflowJSON) {
  const key = 'comfy-studio-workflows'
  const existing = JSON.parse(localStorage.getItem(key) || '[]') as WorkflowJSON[]
  const updated = [workflow, ...existing.filter((w) => w.name !== workflow.name)].slice(0, 20)
  localStorage.setItem(key, JSON.stringify(updated))
}

export function loadFromLocalStorage(): WorkflowJSON[] {
  try {
    return JSON.parse(localStorage.getItem('comfy-studio-workflows') || '[]')
  } catch {
    return []
  }
}

export function loadWorkflowFromFile(file: File): Promise<WorkflowJSON> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string)
        resolve(data)
      } catch (e) {
        reject(e)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}