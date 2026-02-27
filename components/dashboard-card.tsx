interface DashboardCardProps {
  children: React.ReactNode
  className?: string
}

export function DashboardCard({ children, className = "" }: DashboardCardProps) {
  return (
    <div className={`bg-[#161b22] border border-[#2a3444] rounded-lg ${className}`}>
      {children}
    </div>
  )
}
