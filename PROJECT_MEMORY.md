# Mission Control - Project Memory
## Status
Status: Active development
Path: ~/AI_PROJECTS/mission-control
GitHub: git@github.com:joshrice171723-creator/mission-control.git
Web: https://github.com/joshrice171723-creator/mission-control
Local dev: `cd ~/AI_PROJECTS/mission-control && pnpm install && pnpm dev` → localhost:3000

## History
- Created in /tmp/mission-control as Next.js Linear-style dashboard for custom OpenClaw tools
- Moved to permanent ~/AI_PROJECTS/mission-control
- Git history reset clean (no node_modules/.next)
- SSH push success (id_ed25519_mission key)
- pnpm deps (npm deprecated)

## Stack
- Next.js 16 (Turbopack)
- Tailwind CSS (Linear purple theme #A78BFA)
- TypeScript
- Zustand (tool store, localStorage)
- Lucide React icons
- pnpm

## Rules
- **No /tmp**—all work in ~/AI_PROJECTS/mission-control
- **.gitignore always first**: node_modules/, .next/, dist/, build/, .env, *.log, .DS_Store
- pnpm install/dev/build (no npm)
- Commit source only (read PROJECT_MEMORY.md before changes)
- Update this file after major changes (features, deploys, stack updates)

## Current Features
- Sidebar nav (Dashboard/Tools/Workflows/Agents/Settings)
- Tool cards (name/desc/config editor, Run btn mock)
- Zustand store + localStorage persist
- Responsive dark theme

## Next
- +New Tool modal (form → store)
- OpenClaw API mocks (/api/tools/run)
- Drag/drop reordering
- shadcn components
- Dark/light toggle
- Deploy script (Vercel/Netlify)

Last updated: 2026-03-12