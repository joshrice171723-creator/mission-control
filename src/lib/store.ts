// src/lib/store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Tool {
  id: string
  name: string
  description: string
  config: any
}

interface Store {
  tools: Tool[]
  addTool: (tool: Omit<Tool, 'id'>) => void
  removeTool: (id: string) => void
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      tools: [
        {
          id: 'shell',
          name: 'Shell Exec',
          description: 'Run shell commands',
          config: { command: '' }
        }
      ],
      addTool: (tool) => set((state) => ({
        tools: [...state.tools, { ...tool, id: crypto.randomUUID() }]
      })),
      removeTool: (id) => set((state) => ({
        tools: state.tools.filter(t => t.id !== id)
      }))
    }),
    {
      name: 'mission-control-tools'
    }
  )
)
