"use client"

import { Menu, MoreVertical } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface DashboardHeaderProps {
  title: string
  rightContent?: React.ReactNode
}

export function DashboardHeader({ title, rightContent }: DashboardHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#2a3444]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#8b949e] hover:text-[#e6edf3] transition-colors"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <MoreVertical className="w-5 h-5 text-[#8b949e]" />
        </div>
        <h1 className="text-lg md:text-xl font-semibold text-[#e6edf3] text-center flex-1" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="flex items-center gap-4">
          {rightContent}
        </div>
      </header>

      {menuOpen && (
        <div className="absolute top-14 left-4 z-50 bg-[#1c2333] border border-[#2a3444] rounded-lg shadow-xl p-3 min-w-[220px]">
          <nav className="flex flex-col gap-1">
            <Link href="/" className="px-3 py-2 rounded hover:bg-[#2a3444] text-sm text-[#e6edf3] transition-colors">
              Home
            </Link>
            <Link href="/production-overview" className="px-3 py-2 rounded hover:bg-[#2a3444] text-sm text-[#e6edf3] transition-colors">
              Production Overview
            </Link>
            <Link href="/activity-log" className="px-3 py-2 rounded hover:bg-[#2a3444] text-sm text-[#e6edf3] transition-colors">
              Activity Log
            </Link>
            <Link href="/machine-analytics" className="px-3 py-2 rounded hover:bg-[#2a3444] text-sm text-[#e6edf3] transition-colors">
              Machine Analytics
            </Link>
            <Link href="/command-center" className="px-3 py-2 rounded hover:bg-[#2a3444] text-sm text-[#e6edf3] transition-colors">
              Command Center
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
