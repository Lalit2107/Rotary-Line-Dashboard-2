"use client"

import { Menu, MoreVertical } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface DashboardHeaderProps {
  title: React.ReactNode
  rightContent?: React.ReactNode
}

export function DashboardHeader({ title, rightContent }: DashboardHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative flex items-center px-4 sm:px-6 py-3 sm:py-4 border-b border-[#1e2d3d]" style={{ background: "linear-gradient(180deg, #141c26 0%, #0d1117 100%)" }}>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#6b7b8d] hover:text-[#c9d1d9] transition-colors p-1"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5 text-[#6b7b8d]" />
      </div>
      <h1 className="flex-1 text-center text-sm sm:text-base md:text-xl font-semibold text-[#c9d1d9] tracking-wide px-2">
        {title}
      </h1>
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {rightContent}
      </div>

      {menuOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
          <div className="absolute top-full left-4 z-50 bg-[#161b22] border border-[#2a3444] rounded-lg shadow-2xl p-2 min-w-[200px] mt-1">
            <nav className="flex flex-col">
              {[
                { href: "/", label: "Home" },
                { href: "/production-overview", label: "Production Overview" },
                { href: "/activity-log", label: "Activity Log" },
                { href: "/machine-analytics", label: "Machine Analytics" },
                { href: "/command-center", label: "Command Center" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded text-sm text-[#c9d1d9] hover:bg-[#1c2333] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  )
}
