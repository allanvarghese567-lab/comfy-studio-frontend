# Comfy Studio Frontend

Phase 1 of a component-based frontend inspired by ComfyUI / Comfy Cloud.

## Features (Phase 1)

- Dark theme matching modern AI tooling aesthetics
- React Flow based node canvas
- Custom node components with typed styling
- Zustand state management for the workflow graph
- Sidebar to add basic node types
- Top bar with Open / Save / Queue actions (UI only for now)

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Flow (`@xyflow/react`)
- Zustand

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── layout/          # AppShell, TopBar, Sidebar
│   └── graph/           # WorkflowCanvas, CustomNode
├── stores/              # Zustand stores
├── types/               # Shared TypeScript types
└── lib/                 # Utilities
```

## Next Phases

- Phase 2: Agent panel, asset gallery, real workflow JSON import/export
- Phase 3: GitHub OAuth + repo linking + commit generated assets
- Phase 4: Polish, more node types, keyboard shortcuts

---

Built for experimentation with AI image workflows and GitHub project integration.
