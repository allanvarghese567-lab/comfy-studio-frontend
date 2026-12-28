# Comfy Studio Frontend

A component-based frontend inspired by ComfyUI / Comfy Cloud.

## Current Status: Phase 2

### Features

**Phase 1**
- Dark theme matching modern AI tooling aesthetics
- React Flow based node canvas
- Custom node components
- Zustand state management
- Sidebar to add nodes

**Phase 2 (new)**
- **Agent Panel** – right-side chat interface with simulated responses
- **Asset Gallery** – bottom panel showing generated images + download
- **Workflow Save / Load**
  - Save downloads a `.json` file and stores it in localStorage
  - Open loads a workflow JSON back onto the canvas
- Improved three-column layout (Nodes | Canvas + Assets | Agent)

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Flow (`@xyflow/react`)
- Zustand

## Getting Started

```bash
git clone https://github.com/allanvarghese567-lab/comfy-studio-frontend.git
cd comfy-studio-frontend
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── layout/          # AppShell, TopBar, Sidebar
│   ├── graph/           # WorkflowCanvas, CustomNode
│   ├── agent/           # AgentPanel, PromptComposer
│   ├── assets/          # AssetGallery
│   └── workflow/        # workflowIO helpers
├── stores/              # workflowStore, agentStore
├── types/
└── lib/
```

## How to use

1. Click nodes in the left sidebar to add them
2. Drag to reposition, connect handles to link nodes
3. Use **Save** to download the current graph as JSON
4. Use **Open** to load a previously saved workflow
5. Talk to the Agent on the right (currently simulated)
6. Generated placeholder assets appear in the bottom gallery

## Next: Phase 3

- GitHub OAuth + repo linking
- Load/save workflows directly from your repositories
- Commit generated assets back to a chosen repo
- Real LLM / backend integration for the agent

---

Built for AI workflow experimentation and GitHub project integration.
