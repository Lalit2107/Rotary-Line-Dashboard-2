"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardCard } from "@/components/dashboard-card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell,
} from "recharts"
import { Signal, ChevronDown, Calendar, Zap, TrendingDown, Truck } from "lucide-react"

const lineData = [
  { line: "Line 1", shift: "Shift 1", sheets: "5,256", sheetsProd: "1,371", hammerStroke: 906, convSpeed: 45.1, power: 55.6, status: "Running", priority: "Running", priorityColor: "#f59e0b" },
  { line: "Line 2", shift: "Shift 2", sheets: "5,356", sheetsProd: "1,911", hammerStroke: 908, convSpeed: 45.0, power: 53.3, status: "Running", priority: "Running", priorityColor: "#f59e0b" },
  { line: "Line 3", shift: "Shift 1", sheets: "5,864", sheetsProd: "1,637", hammerStroke: 739, convSpeed: 45.3, power: 55.2, status: "Running", priority: "Running", priorityColor: "#f59e0b" },
  { line: "Line 4", shift: "Shift 1", sheets: "5,864", sheetsProd: "1,847", hammerStroke: 738, convSpeed: 45.3, power: 59.3, status: "Running", priority: "Running", priorityColor: "#10b981" },
  { line: "Line 5", shift: "Shift 3", sheets: "5,410", sheetsProd: "1,730", hammerStroke: 798, convSpeed: 45.4, power: 59.5, status: "Running", priority: "Maintenance", priorityColor: "#f59e0b" },
  { line: "Line 6", shift: "Shift 3", sheets: "5,887", sheetsProd: "1,059", hammerStroke: 696, convSpeed: 49.3, power: 26.8, status: "Running", priority: "Maintenance", priorityColor: "#f59e0b" },
  { line: "Line 7", shift: "Shift 1", sheets: "5,629", sheetsProd: "1,586", hammerStroke: 755, convSpeed: 56.7, power: 59.3, status: "Running", priority: "Idle", priorityColor: "#f85149" },
]

const productionOutputData = [
  { name: "S0", value: 23800, color: "#3b82f6" },
  { name: "25", value: 21400, color: "#f85149" },
  { name: "S5", value: 23300, color: "#10b981" },
]

const powerConsumptionData = Array.from({ length: 40 }, (_, i) => {
  const hour = 6 + (i / 40) * 18
  const h = Math.floor(hour)
  return {
    time: `${String(h).padStart(2, "0")}:00`,
    value: 25 + Math.random() * 10 + Math.sin(i * 0.3) * 3,
  }
})

const shiftPerformanceData = [
  { name: "Shift 1", s1: 23600, s3: 21400 },
  { name: "Shift 2", s1: 21400, s3: 0 },
  { name: "Shift 3", s1: 21400, s3: 0 },
]

const productivityHeatmap = [
  { line: "Line 1", s1: 0.9, s2: 0.8, s3: 0.85 },
  { line: "Line 2", s1: 0.7, s2: 0.75, s3: 0.8 },
  { line: "Line 3", s1: 0.6, s2: 0.65, s3: 0.7 },
  { line: "Line 4", s1: 0.8, s2: 0.6, s3: 0.5 },
  { line: "Line 5", s1: 0.5, s2: 0.55, s3: 0.45 },
]

function getShiftBadgeColor(shift: string) {
  switch (shift) {
    case "Shift 1": return "bg-[#3b82f6]/20 text-[#3b82f6] border-[#3b82f6]/30"
    case "Shift 2": return "bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/30"
    case "Shift 3": return "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30"
    default: return "bg-[#8b949e]/20 text-[#8b949e] border-[#8b949e]/30"
  }
}

function getStatusColor(priority: string) {
  switch (priority) {
    case "Running": return "text-[#10b981]"
    case "Maintenance": return "text-[#f59e0b]"
    case "Idle": return "text-[#f85149]"
    default: return "text-[#8b949e]"
  }
}

function getStatusDot(priority: string) {
  switch (priority) {
    case "Running": return "bg-[#10b981]"
    case "Maintenance": return "bg-[#f59e0b]"
    case "Idle": return "bg-[#f85149]"
    default: return "bg-[#8b949e]"
  }
}

function HeatmapCell({ value, color }: { value: number; color: string }) {
  const opacity = 0.3 + value * 0.7
  return (
    <div
      className="w-8 h-6 rounded-sm"
      style={{ backgroundColor: color, opacity }}
    />
  )
}

export default function CommandCenter() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader
        title="Plant Production Command Center &mdash; 10 Lines Overview"
        rightContent={
          <div className="flex items-center gap-4 text-[#8b949e]">
            <Signal className="w-4 h-4" />
            <div className="flex items-center gap-1 text-sm">
              <span className="text-[#e6edf3]">All Shifts</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Calendar className="w-4 h-4" />
              <span className="text-[#e6edf3]">04/25/2024</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        }
      />

      <div className="p-4 md:p-6 flex flex-col gap-5">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Total Sheets Produced</p>
            <p className="text-3xl font-bold text-[#e6edf3]">68,350</p>
            <div className="mt-1 flex justify-center">
              <svg className="w-5 h-5 text-[#06b6d4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <path d="M6 6V4a2 2 0 012-2h8a2 2 0 012 2v2" />
              </svg>
            </div>
          </DashboardCard>

          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">
              Total Power Consumption <span className="text-[10px]">(kWh)</span>
            </p>
            <p className="text-3xl font-bold text-[#e6edf3]">10,580</p>
            <div className="mt-1 flex justify-center">
              <Zap className="w-5 h-5 text-[#f59e0b]" />
            </div>
          </DashboardCard>

          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">
              Overall Plant Utilization <span className="text-[10px]">(%)</span>
            </p>
            <p className="text-3xl font-bold text-[#e6edf3]">87%</p>
            <div className="mt-2 w-full h-2 bg-[#1c2333] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: "87%", background: "linear-gradient(to right, #10b981, #f59e0b)" }} />
            </div>
          </DashboardCard>

          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Total Hammer Strokes</p>
            <p className="text-3xl font-bold text-[#e6edf3]">48,260</p>
            <div className="mt-1 flex justify-center">
              <TrendingDown className="w-5 h-5 text-[#f59e0b]" />
            </div>
          </DashboardCard>

          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Average Conveyor Speed</p>
            <p className="text-2xl font-bold text-[#e6edf3]">
              45.8 <span className="text-sm font-normal text-[#8b949e]">m/min</span>
            </p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <Truck className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <div className="mt-1 w-full h-2 bg-[#1c2333] rounded-full overflow-hidden">
              <div className="h-full bg-[#10b981] rounded-full" style={{ width: "75%" }} />
            </div>
          </DashboardCard>
        </div>

        {/* Line Wise Table */}
        <DashboardCard className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold text-[#e6edf3]">Line Wise</h3>
            <ChevronDown className="w-4 h-4 text-[#8b949e]" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[#8b949e] text-xs">
                  <th className="text-left pb-3 font-medium">Lines</th>
                  <th className="text-left pb-3 font-medium">Current Shift</th>
                  <th className="text-left pb-3 font-medium">Sheets Produced</th>
                  <th className="text-left pb-3 font-medium">Hammer Stroke Count</th>
                  <th className="text-left pb-3 font-medium">Conveyor Speed <span className="text-[10px]">(m/min)</span></th>
                  <th className="text-left pb-3 font-medium">Power Consumption</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                  <th className="text-left pb-3 font-medium">Priority</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {lineData.map((row, i) => (
                  <tr key={i} className="border-t border-[#2a3444]/50">
                    <td className="py-3 text-[#e6edf3]">{row.line}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getShiftBadgeColor(row.shift)}`}>
                        {row.shift}
                      </span>
                    </td>
                    <td className="py-3 text-[#e6edf3]">{row.sheets}</td>
                    <td className="py-3 text-[#e6edf3]">{row.hammerStroke}</td>
                    <td className="py-3 text-[#e6edf3] font-semibold">
                      {row.convSpeed} <span className="text-xs font-normal text-[#8b949e]">m/min</span>
                    </td>
                    <td className="py-3 text-[#e6edf3] font-semibold">
                      {row.power} <span className="text-xs font-normal text-[#8b949e]">kWh</span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${getStatusDot(row.status)}`} />
                        <span className="text-[#e6edf3] text-xs">{row.status}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className={`w-2 h-2 rounded-full inline-block ${getStatusDot(row.priority)}`} />
                    </td>
                    <td className={`py-3 text-xs font-semibold ${getStatusColor(row.priority)}`}>
                      {row.priority}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>

        {/* Bottom Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Production Output Comparison */}
          <DashboardCard className="p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Production Output Comparison</h3>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productionOutputData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" horizontal={false} />
                  <XAxis type="number" stroke="#8b949e" fontSize={10} tickLine={false} axisLine={{ stroke: "#2a3444" }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#8b949e"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    width={30}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                    formatter={(value: number) => [`${(value / 1000).toFixed(1)}k`, "Output"]}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {productionOutputData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Power Consumption Across Shifts */}
          <DashboardCard className="p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Power Consumption Across Shifts</h3>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={powerConsumptionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis
                    dataKey="time"
                    stroke="#8b949e"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    interval={9}
                  />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    domain={[20, 40]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Efficiency (Output per kWh) */}
          <DashboardCard className="p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Efficiency (Output per kWh)</h3>
            <div className="flex flex-col gap-2">
              {[
                { shift: "Shift 1", v1: 6.88, v2: 6.84 },
                { shift: "Shift 2", v1: 6.28, v2: 6.44 },
                { shift: "Shift 3", v1: 6.28, v2: 6.44 },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-[#8b949e] w-14">{row.shift}</span>
                  <span className="bg-[#3b82f6] text-[#e6edf3] px-3 py-1 rounded text-sm font-bold">{row.v1}</span>
                  <span className="bg-[#1c2333] border border-[#2a3444] text-[#e6edf3] px-3 py-1 rounded text-sm font-bold">{row.v2}</span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Second Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Shift Production Performance */}
          <DashboardCard className="p-4">
            <div className="flex items-center gap-4 mb-3">
              <h3 className="text-sm font-semibold text-[#e6edf3]">Shift Production Performance</h3>
              <div className="flex items-center gap-3 text-xs text-[#8b949e]">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-[#3b82f6] rounded-sm" />
                  <span>Shift 1</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-[#f59e0b] rounded-sm" />
                  <span>Shift 3</span>
                </div>
              </div>
            </div>
            <div className="h-[140px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: "Shift 1", s1: 23600, s3: 21400 },
                  { name: "Shift 2", s1: 21400, s3: 0 },
                  { name: "Shift 3", s1: 21400, s3: 0 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis dataKey="name" stroke="#8b949e" fontSize={10} tickLine={false} axisLine={{ stroke: "#2a3444" }} />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}` : String(v)}
                    domain={[0, 60000]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                    formatter={(value: number) => [`${(value / 1000).toFixed(1)}k`, ""]}
                  />
                  <Bar dataKey="s1" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="s3" fill="#f59e0b" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Productivity by Line and Shift (Heatmap) */}
          <DashboardCard className="p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Productivity by Line and Shift</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-[#8b949e]">
                    <th className="text-left pb-2"></th>
                    <th className="text-center pb-2">Shift 1</th>
                    <th className="text-center pb-2">Shift 2</th>
                    <th className="text-center pb-2">Shift 3</th>
                  </tr>
                </thead>
                <tbody>
                  {productivityHeatmap.map((row, i) => (
                    <tr key={i}>
                      <td className="py-1 text-[#8b949e] pr-3">{row.line}</td>
                      <td className="py-1 text-center">
                        <div className="flex justify-center">
                          <div className="w-8 h-5 rounded-sm" style={{ backgroundColor: "#3b82f6", opacity: 0.3 + row.s1 * 0.7 }} />
                          <div className="w-8 h-5 rounded-sm ml-0.5" style={{ backgroundColor: "#10b981", opacity: 0.3 + row.s1 * 0.7 }} />
                        </div>
                      </td>
                      <td className="py-1 text-center">
                        <div className="flex justify-center">
                          <div className="w-8 h-5 rounded-sm" style={{ backgroundColor: "#3b82f6", opacity: 0.3 + row.s2 * 0.7 }} />
                          <div className="w-8 h-5 rounded-sm ml-0.5" style={{ backgroundColor: "#10b981", opacity: 0.3 + row.s2 * 0.7 }} />
                        </div>
                      </td>
                      <td className="py-1 text-center">
                        <div className="flex justify-center">
                          <div className="w-8 h-5 rounded-sm" style={{ backgroundColor: "#f59e0b", opacity: 0.3 + row.s3 * 0.7 }} />
                          <div className="w-8 h-5 rounded-sm ml-0.5" style={{ backgroundColor: "#10b981", opacity: 0.3 + row.s3 * 0.7 }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>

          {/* Efficiency (Output per kWh) - Bottom */}
          <DashboardCard className="p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Efficiency (Output per kWh)</h3>
            <div className="flex flex-col gap-3">
              {[
                { shift: "Shift 1", v1: 6.8, v2: 6.4, c1: "#3b82f6" },
                { shift: "Shift 2", v1: 6.2, v2: 6.4, c1: "#f59e0b" },
                { shift: "Shift 3", v1: 6.2, v2: 6.4, c1: "#f59e0b" },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs text-[#8b949e] w-14">{row.shift}</span>
                  <span className="text-xl font-bold text-[#e6edf3] px-3 py-1 rounded" style={{ backgroundColor: row.c1 }}>
                    {row.v1}
                  </span>
                  <span className="bg-[#1c2333] border border-[#2a3444] text-xl font-bold text-[#e6edf3] px-3 py-1 rounded">
                    {row.v2}
                  </span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}
