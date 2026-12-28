import TopBar from './TopBar'
import Sidebar from './Sidebar'
import WorkflowCanvas from '../graph/WorkflowCanvas'

export default function AppShell() {
  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1">
          <WorkflowCanvas />
        </main>
      </div>
    </div>
  )
}