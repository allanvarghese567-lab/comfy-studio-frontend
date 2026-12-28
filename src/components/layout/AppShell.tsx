import TopBar from './TopBar'
import Sidebar from './Sidebar'
import WorkflowCanvas from '../graph/WorkflowCanvas'
import AgentPanel from '../agent/AgentPanel'
import AssetGallery from '../assets/AssetGallery'

export default function AppShell() {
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

        {/* Right: Agent */}
        <AgentPanel />
      </div>
    </div>
  )
}