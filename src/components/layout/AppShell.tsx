import { useState } from 'react'
import TopBar from './TopBar'
import Sidebar from './Sidebar'
import WorkflowCanvas from '../graph/WorkflowCanvas'
import AgentPanel from '../agent/AgentPanel'
import AssetGallery from '../assets/AssetGallery'
import GitHubPanel from '../github/GitHubPanel'

type RightTab = 'agent' | 'github'

export default function AppShell() {
  const [rightTab, setRightTab] = useState<RightTab>('agent')

  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Node library */}
        <Sidebar />

        {/* Center: Canvas + Assets */}
        <div className="flex flex-1 flex-col">
          <main className="flex-1">
            <WorkflowCanvas />
          </main>
          <AssetGallery />
        </div>

        {/* Right: Agent / GitHub tabs */}
        <div className="flex w-80 flex-col border-l border-border">
          <div className="flex border-b border-border">
            <button
              onClick={() => setRightTab('agent')}
              className={`flex-1 py-2 text-xs font-medium transition ${
                rightTab === 'agent'
                  ? 'border-b-2 border-accent text-white'
                  : 'text-muted hover:text-white'
              }`}
            >
              Agent
            </button>
            <button
              onClick={() => setRightTab('github')}
              className={`flex-1 py-2 text-xs font-medium transition ${
                rightTab === 'github'
                  ? 'border-b-2 border-accent text-white'
                  : 'text-muted hover:text-white'
              }`}
            >
              GitHub
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            {rightTab === 'agent' ? <AgentPanel /> : <GitHubPanel />}
          </div>
        </div>
      </div>
    </div>
  )
}