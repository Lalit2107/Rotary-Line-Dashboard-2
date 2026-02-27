import Link from "next/link"
import { BarChart3, Activity, Gauge, LayoutDashboard } from "lucide-react"

const pages = [
  {
    title: "Production Overview",
    description: "Rotary Line - Shift 1 Production Overview with sheet counts, power consumption, and machine utilization",
    href: "/production-overview",
    icon: BarChart3,
  },
  {
    title: "Activity Log",
    description: "Real-Time Activity Log with event tracking, production summary, and activity timeline",
    href: "/activity-log",
    icon: Activity,
  },
  {
    title: "Machine Analytics",
    description: "Rotary Machine Analytics with gauges, scatter plots, speed variations, and alerts",
    href: "/machine-analytics",
    icon: Gauge,
  },
  {
    title: "Command Center",
    description: "Plant Production Command Center with 10 Lines Overview, shift comparisons, and efficiency metrics",
    href: "/command-center",
    icon: LayoutDashboard,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-3xl w-full">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#c9d1d9] text-center mb-1 sm:mb-2">Industrial Production Dashboard</h1>
        <p className="text-xs sm:text-sm text-[#5a6a7a] text-center mb-6 sm:mb-10">Select a dashboard to view</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {pages.map((page) => {
            const Icon = page.icon
            return (
              <Link
                key={page.href}
                href={page.href}
                className="bg-[#0f1923] border border-[#1e2d3d] rounded-md p-4 sm:p-5 hover:border-[#3b82f6] transition-all group"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#4a5568] group-hover:text-[#3b82f6] transition-colors" />
                  <h2 className="text-sm sm:text-base font-semibold text-[#c9d1d9] group-hover:text-[#3b82f6] transition-colors">
                    {page.title}
                  </h2>
                </div>
                <p className="text-[11px] sm:text-xs text-[#5a6a7a] leading-relaxed">{page.description}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
