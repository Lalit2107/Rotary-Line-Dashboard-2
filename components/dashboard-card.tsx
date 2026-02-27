interface DashboardCardProps {
  children: React.ReactNode
  className?: string
}

export function DashboardCard({ children, className = "" }: DashboardCardProps) {
  return (
    <div className={`bg-[#0f1923] border border-[#1e2d3d] rounded-md ${className}`}>
      {children}
    </div>
  )
}
