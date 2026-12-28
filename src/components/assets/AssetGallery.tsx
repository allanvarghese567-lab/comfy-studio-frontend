import { useAgentStore } from '../../stores/agentStore'
import { useGitHubStore } from '../../stores/githubStore'
import * as gh from '../../lib/github'
import { Download, Image as ImageIcon, Upload } from 'lucide-react'
import { useState } from 'react'

export default function AssetGallery() {
  const assets = useAgentStore((s) => s.assets)
  const { token, user, selectedRepo } = useGitHubStore()
  const [status, setStatus] = useState('')

  const handleCommitAsset = async (asset: (typeof assets)[0]) => {
    if (!token || !user || !selectedRepo) {
      setStatus('Connect GitHub + select a repo first')
      setTimeout(() => setStatus(''), 2500)
      return
    }

    setStatus('Committing...')
    try {
      // For demo we commit a small text placeholder describing the asset.
      // Real image binary commit would need base64 of the actual file.
      const path = `assets/${asset.name}.txt`
      const content = `Asset: ${asset.name}\nSource: ${asset.source || 'unknown'}\nURL: ${asset.url}\nCreated: ${new Date(asset.createdAt).toISOString()}\n`

      let sha: string | undefined
      try {
        const existing = await gh.getFileContent(token, user.login, selectedRepo.name, path)
        sha = existing.sha
      } catch {
        // new file
      }

      await gh.createOrUpdateFile(
        token,
        user.login,
        selectedRepo.name,
        path,
        content,
        `Add asset ${asset.name} via Comfy Studio`,
        sha,
        selectedRepo.default_branch
      )
      setStatus(`Committed ${asset.name} ✓`)
      setTimeout(() => setStatus(''), 3000)
    } catch (e: any) {
      setStatus('Error: ' + e.message)
      setTimeout(() => setStatus(''), 3000)
    }
  }

  if (assets.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center gap-2 border-t border-border bg-surface text-muted">
        <ImageIcon size={22} className="opacity-40" />
        <p className="text-xs">No assets yet</p>
        <p className="text-[10px]">Ask the Agent to generate or use Queue</p>
      </div>
    )
  }

  return (
    <div className="border-t border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          Assets ({assets.length})
        </span>
        {status && <span className="text-[10px] text-accent">{status}</span>}
      </div>
      <div className="grid max-h-44 grid-cols-4 gap-1.5 overflow-y-auto p-2 sm:grid-cols-5 md:grid-cols-6">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="group relative aspect-square overflow-hidden rounded-md border border-border bg-surface-2"
          >
            <img
              src={asset.url}
              alt={asset.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/65 opacity-0 transition group-hover:opacity-100">
              <a
                href={asset.url}
                download={asset.name}
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"
                title="Download"
              >
                <Download size={13} />
              </a>
              <button
                onClick={() => handleCommitAsset(asset)}
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"
                title="Commit to GitHub"
              >
                <Upload size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}