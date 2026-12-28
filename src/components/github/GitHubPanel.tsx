import { useState } from 'react'
import { useGitHubStore } from '../../stores/githubStore'
import { useWorkflowStore } from '../../stores/workflowStore'
import { exportWorkflow } from '../workflow/workflowIO'
import * as gh from '../../lib/github'
import { Github, LogOut, RefreshCw, Upload, Download, FolderGit2, Loader2 } from 'lucide-react'

export default function GitHubPanel() {
  const {
    token, user, repos, selectedRepo, isLoading, error,
    setToken, logout, loadRepos, selectRepo, clearError,
  } = useGitHubStore()
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore()

  const [tokenInput, setTokenInput] = useState('')
  const [status, setStatus] = useState('')
  const [workflowPath, setWorkflowPath] = useState('workflows/my-workflow.json')

  const handleConnect = async () => {
    if (!tokenInput.trim()) return
    await setToken(tokenInput.trim())
    setTokenInput('')
  }

  const handleSaveToGitHub = async () => {
    if (!token || !selectedRepo || !user) return
    setStatus('Saving...')
    try {
      const workflow = exportWorkflow(nodes, edges, selectedRepo.name + ' workflow')
      const content = JSON.stringify(workflow, null, 2)

      // try to get existing sha
      let sha: string | undefined
      try {
        const existing = await gh.getFileContent(token, user.login, selectedRepo.name, workflowPath)
        sha = existing.sha
      } catch {
        // file doesn't exist yet
      }

      await gh.createOrUpdateFile(
        token,
        user.login,
        selectedRepo.name,
        workflowPath,
        content,
        `Update workflow via Comfy Studio`,
        sha,
        selectedRepo.default_branch
      )
      setStatus('Saved to GitHub ✓')
      setTimeout(() => setStatus(''), 3000)
    } catch (e: any) {
      setStatus('Error: ' + e.message)
    }
  }

  const handleLoadFromGitHub = async () => {
    if (!token || !selectedRepo || !user) return
    setStatus('Loading...')
    try {
      const { content } = await gh.getFileContent(token, user.login, selectedRepo.name, workflowPath)
      const workflow = JSON.parse(content)
      setNodes(workflow.nodes || [])
      setEdges(workflow.edges || [])
      setStatus(`Loaded ${workflow.name || 'workflow'} ✓`)
      setTimeout(() => setStatus(''), 3000)
    } catch (e: any) {
      setStatus('Error: ' + e.message)
    }
  }

  // Not connected
  if (!token || !user) {
    return (
      <div className="flex h-full flex-col border-l border-border bg-surface">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <Github size={16} className="text-muted" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">GitHub</span>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <p className="text-xs leading-relaxed text-muted">
            Connect with a GitHub Personal Access Token (classic or fine-grained) that has <code className="text-accent">repo</code> scope.
          </p>

          <input
            type="password"
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            placeholder="ghp_xxxxxxxxxxxx"
            className="rounded-md border border-border bg-surface-2 px-3 py-2 text-xs text-white placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <button
            onClick={handleConnect}
            disabled={!tokenInput.trim() || isLoading}
            className="flex items-center justify-center gap-2 rounded-md bg-accent px-3 py-2 text-xs font-medium text-white transition hover:bg-accent/90 disabled:opacity-50"
          >
            {isLoading ? <Loader2 size={14} className="animate-spin" /> : <Github size={14} />}
            Connect GitHub
          </button>

          {error && (
            <p className="text-xs text-red-400">{error}</p>
          )}

          <p className="mt-auto text-[10px] leading-relaxed text-muted">
            Create a token at{' '}
            <a
              href="https://github.com/settings/tokens"
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              github.com/settings/tokens
            </a>
          </p>
        </div>
      </div>
    )
  }

  // Connected
  return (
    <div className="flex h-full flex-col border-l border-border bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <div className="flex items-center gap-2">
          <img src={user.avatar_url} alt="" className="h-5 w-5 rounded-full" />
          <span className="text-xs font-medium text-white">{user.login}</span>
        </div>
        <button
          onClick={logout}
          className="rounded p-1 text-muted transition hover:bg-surface-2 hover:text-white"
          title="Disconnect"
        >
          <LogOut size={14} />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {/* Repo selector */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              Repository
            </span>
            <button
              onClick={loadRepos}
              className="text-muted hover:text-white"
              title="Refresh"
            >
              <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
            </button>
          </div>

          <select
            value={selectedRepo?.id || ''}
            onChange={(e) => {
              const repo = repos.find((r) => r.id === Number(e.target.value))
              selectRepo(repo || null)
            }}
            className="w-full rounded-md border border-border bg-surface-2 px-2 py-1.5 text-xs text-white focus:border-accent focus:outline-none"
          >
            <option value="">Select a repo...</option>
            {repos.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} {r.private ? '🔒' : ''}
              </option>
            ))}
          </select>
        </div>

        {selectedRepo && (
          <>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                Workflow path
              </label>
              <input
                value={workflowPath}
                onChange={(e) => setWorkflowPath(e.target.value)}
                className="w-full rounded-md border border-border bg-surface-2 px-2 py-1.5 text-xs text-white focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={handleSaveToGitHub}
                className="flex items-center justify-center gap-2 rounded-md border border-border bg-surface-2 px-3 py-2 text-xs text-white transition hover:bg-border"
              >
                <Upload size={14} />
                Save workflow to GitHub
              </button>

              <button
                onClick={handleLoadFromGitHub}
                className="flex items-center justify-center gap-2 rounded-md border border-border bg-surface-2 px-3 py-2 text-xs text-white transition hover:bg-border"
              >
                <Download size={14} />
                Load workflow from GitHub
              </button>
            </div>

            {status && (
              <p className="text-xs text-accent">{status}</p>
            )}

            <a
              href={selectedRepo.html_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[10px] text-muted hover:text-accent"
            >
              <FolderGit2 size={12} />
              Open repo on GitHub
            </a>
          </>
        )}
      </div>
    </div>
  )
}