import Link from "next/link"

export default function HomePage() {
  const pages = [
    {
      title: "Production Overview",
      description: "Rotary Line - Shift 1 Production Overview with sheet counts, power consumption, and machine utilization",
      href: "/production-overview",
    },
    {
      title: "Activity Log",
      description: "Real-Time Activity Log with event tracking, production summary, and activity timeline",
      href: "/activity-log",
    },
    {
      title: "Machine Analytics",
      description: "Rotary Machine Analytics with gauges, scatter plots, speed variations, and alerts",
      href: "/machine-analytics",
    },
    {
      title: "Command Center",
      description: "Plant Production Command Center with 10 Lines Overview, shift comparisons, and efficiency metrics",
      href: "/command-center",
    },
  ]

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-[#e6edf3] text-center mb-2">Industrial Production Dashboard</h1>
        <p className="text-[#8b949e] text-center mb-10">Select a dashboard to view</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="bg-[#161b22] border border-[#2a3444] rounded-lg p-6 hover:border-[#3b82f6] transition-colors group"
            >
              <h2 className="text-lg font-semibold text-[#e6edf3] group-hover:text-[#3b82f6] transition-colors mb-2">
                {page.title}
              </h2>
              <p className="text-sm text-[#8b949e]">{page.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
