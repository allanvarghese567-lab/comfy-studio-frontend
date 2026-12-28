import { useEffect } from 'react'
import { useWorkflowStore } from '../stores/workflowStore'
import { exportWorkflow, downloadWorkflow, saveToLocalStorage } from '../components/workflow/workflowIO'

export function useKeyboardShortcuts() {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't trigger when typing in inputs
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      // Delete selected nodes
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const selected = nodes.filter((n) => n.selected)
        if (selected.length > 0) {
          e.preventDefault()
          const ids = new Set(selected.map((n) => n.id))
          setNodes(nodes.filter((n) => !ids.has(n.id)))
          setEdges(edges.filter((ed) => !ids.has(ed.source) && !ids.has(ed.target)))
        }
      }

      // Ctrl/Cmd + S → save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        const workflow = exportWorkflow(nodes, edges, 'Quick Save')
        saveToLocalStorage(workflow)
        downloadWorkflow(workflow)
      }

      // Ctrl/Cmd + A → select all (basic)
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault()
        setNodes(nodes.map((n) => ({ ...n, selected: true })))
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [nodes, edges, setNodes, setEdges])
}