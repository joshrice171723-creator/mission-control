// src/components/ToolCard.tsx
'use client'
import { Trash2 } from 'lucide-react'
import { useStore } from '@/lib/store'

interface Props {
  tool: any
}

export default function ToolCard({ tool }: Props) {
  return (
    <div className="bg-card p-6 rounded-xl border shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-3">
        <h2 className="text-xl font-semibold">{tool.name}</h2>
        <button className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/10 transition">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <p className="text-muted-foreground mb-4">{tool.description}</p>
      <div className="space-y-2 mb-6">
        <label className="block text-sm font-medium">Command</label>
        <input 
          defaultValue={tool.config.command || ''} 
          className="w-full px-3 py-2 border rounded-lg bg-muted focus:ring-2 focus:ring-primary focus:border-transparent" 
        />
      </div>
      <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg">
        Run Tool
      </button>
    </div>
  )
}
