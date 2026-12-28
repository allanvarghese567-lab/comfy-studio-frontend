# Comfy Studio Frontend

A component-based frontend inspired by ComfyUI / Comfy Cloud, with GitHub integration.

## Current Status: Phase 4

### Features Overview

| Phase | Highlights |
|-------|------------|
| 1 | React Flow canvas, custom nodes, dark theme, Zustand |
| 2 | Agent chat panel, Asset gallery, local JSON save/load |
| 3 | GitHub token auth, repo selector, save/load workflows from GitHub |
| **4** | **Editable node widgets, keyboard shortcuts, Queue simulation, commit assets to GitHub, categorized node library** |

### Phase 4 Details

- **Editable widgets** inside nodes:
  - CLIP Text Encode → prompt textarea
  - KSampler → steps, CFG, seed
  - Empty Latent → width / height
  - Save Image → filename
- **Keyboard shortcuts**
  - `Delete` / `Backspace` → remove selected nodes
  - `Ctrl/Cmd + S` → quick local save + download
  - `Ctrl/Cmd + A` → select all nodes
- **Queue button** now simulates a run and adds a preview asset
- **Commit assets to GitHub** (hover an asset → upload icon)
- Node library organized by category (Input / Sampling / Output)
- More node types: Empty Latent, VAE Decode

## Getting Started

```bash
git clone https://github.com/allanvarghese567-lab/comfy-studio-frontend.git
cd comfy-studio-frontend
npm install
npm run dev
```

## GitHub Connection

1. Create a token at [github.com/settings/tokens](https://github.com/settings/tokens) with `repo` scope
2. Open the **GitHub** tab → paste token → Connect
3. Select a repository
4. Save / Load workflows, or commit assets from the gallery

## Project Structure

```
src/
├── components/
│   ├── layout/
│   ├── graph/           # Canvas + CustomNode (with widgets)
│   ├── agent/
│   ├── assets/          # Gallery + commit to GitHub
│   ├── workflow/
│   └── github/
├── stores/
├── hooks/               # useKeyboardShortcuts
├── lib/
└── types/
```

## Possible Next Steps

- Connect a real FastAPI + ComfyUI backend
- Real LLM agent that builds/modifies the graph
- Binary image commit (base64) instead of placeholder text
- OAuth App flow
- More advanced nodes (ControlNet, IP-Adapter, etc.)
- Undo / Redo history

---

Built for AI workflow experimentation and tight GitHub project integration.
