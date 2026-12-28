import { useAgentStore } from '../../stores/agentStore'
import { Download, Image as ImageIcon } from 'lucide-react'

export default function AssetGallery() {
  const assets = useAgentStore((s) => s.assets)

  if (assets.length === 0) {
    return (
      <div className="flex h-48 flex-col items-center justify-center gap-2 border-t border-border bg-surface text-muted">
        <ImageIcon size={24} className="opacity-40" />
        <p className="text-xs">No assets yet</p>
        <p className="text-[10px]">Generated images will appear here</p>
      </div>
    )
  }

  return (
    <div className="border-t border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          Assets ({assets.length})
        </span>
      </div>
      <div className="grid max-h-48 grid-cols-3 gap-1.5 overflow-y-auto p-2">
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
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition group-hover:opacity-100">
              <a
                href={asset.url}
                download={asset.name}
                className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                title="Download"
              >
                <Download size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}