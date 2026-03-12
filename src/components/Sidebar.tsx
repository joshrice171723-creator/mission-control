// src/components/Sidebar.tsx
'use client'
import { LayoutDashboard, Hammer, Bot, Settings } from 'lucide-react'
import Link from 'next/link'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-background/80 backdrop-blur border-r flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
          Mission Control
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition">
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </Link>
        <Link href="/tools" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition">
          <Hammer className="h-5 w-5" />
          Tools
        </Link>
        <Link href="/workflows" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition">
          <Bot className="h-5 w-5" />
          Workflows
        </Link>
        <Link href="/agents" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition">
          <Bot className="h-5 w-5" />
          Agents
        </Link>
        <Link href="/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition">
          <Settings className="h-5 w-5" />
          Settings
        </Link>
      </nav>
    </aside>
  )
}