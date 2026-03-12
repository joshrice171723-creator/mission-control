// Updated app/page.tsx
'use client'
import ToolCard from '@/components/ToolCard'
import { useStore } from '@/lib/store'
import { Plus } from 'lucide-react'

export default function Home() {
  const { tools } = useStore()

  return (
    <div>
      <div className="mb-8 flex items-center gap-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
          Mission Control
        </h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition">
          <Plus className="h-4 w-4" />
          New Tool
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}
