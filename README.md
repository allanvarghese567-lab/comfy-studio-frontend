# Comfy Studio Frontend

A component-based frontend inspired by ComfyUI / Comfy Cloud, with GitHub integration.

## Current Status: Phase 3

### Features

**Phase 1**
- Dark theme
- React Flow node canvas
- Custom nodes + Zustand store
- Sidebar to add nodes

**Phase 2**
- Agent panel (chat UI)
- Asset gallery
- Local workflow Save / Open (JSON)

**Phase 3 (new)**
- **GitHub connection** via Personal Access Token
- List your repositories
- Select a repo and path
- **Save current workflow** directly to a GitHub repo
- **Load workflow** from a GitHub repo
- Tabbed right panel (Agent | GitHub)
- Connected user shown in the top bar

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Flow (`@xyflow/react`)
- Zustand (with persist for GitHub token)

## Getting Started

```bash
git clone https://github.com/allanvarghese567-lab/comfy-studio-frontend.git
cd comfy-studio-frontend
npm install
npm run dev
```

## GitHub Setup

1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Generate a classic token with `repo` scope (or a fine-grained token with Contents read/write)
3. In the app → open the **GitHub** tab on the right
4. Paste the token and click **Connect GitHub**
5. Select a repository and a path (default: `workflows/my-workflow.json`)
6. Use **Save workflow to GitHub** / **Load workflow from GitHub**

The token is stored only in your browser (`localStorage`).

## Project Structure

```
src/
├── components/
│   ├── layout/
│   ├── graph/
│   ├── agent/
│   ├── assets/
│   ├── workflow/
│   └── github/          ← new
├── stores/
│   ├── workflowStore.ts
│   ├── agentStore.ts
│   └── githubStore.ts   ← new
├── lib/
│   └── github.ts        ← GitHub REST helpers
└── types/
```

## Next Ideas (Phase 4+)

- Real LLM agent connected to your FastAPI backend
- Commit generated images as assets
- Create new repo from template
- OAuth App flow (requires backend)
- More node types + widgets
- Keyboard shortcuts

---

Built for AI workflow experimentation and tight GitHub project integration.
