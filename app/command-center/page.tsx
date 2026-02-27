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
  Cell,
} from "recharts"
import { Signal, ChevronDown, Calendar, Zap, TrendingDown, Truck, Layers } from "lucide-react"

const lineData = [
  { line: "Line 1", shift: "Shift 1", sheets: "5,256", sheetsProd: "1,371", hammer: 906, speed: 45.1, power: 55.6, status: "Running", priority: "Running" },
  { line: "Line 2", shift: "Shift 2", sheets: "5,356", sheetsProd: "1,911", hammer: 908, speed: 45.0, power: 53.3, status: "Running", priority: "Running" },
  { line: "Line 3", shift: "Shift 1", sheets: "5,864", sheetsProd: "1,637", hammer: 739, speed: 45.3, power: 55.2, status: "Running", priority: "Running" },
  { line: "Line 4", shift: "Shift 1", sheets: "5,864", sheetsProd: "1,847", hammer: 738, speed: 45.3, power: 59.3, status: "Running", priority: "Running" },
  { line: "Line 5", shift: "Shift 3", sheets: "5,410", sheetsProd: "1,730", hammer: 798, speed: 45.4, power: 59.5, status: "Running", priority: "Maintenance" },
  { line: "Line 6", shift: "Shift 3", sheets: "5,887", sheetsProd: "1,059", hammer: 696, speed: 49.3, power: 26.8, status: "Running", priority: "Maintenance" },
  { line: "Line 7", shift: "Shift 1", sheets: "5,629", sheetsProd: "1,586", hammer: 755, speed: 56.7, power: 59.3, status: "Running", priority: "Idle" },
]

const outputData = [
  { name: "S0", value: 23800, color: "#3b82f6", label: "23.8k" },
  { name: "25", value: 21400, color: "#ef4444", label: "21.4k" },
  { name: "S5", value: 23300, color: "#22c55e", label: "23.3k" },
]

const powerAcrossShifts = Array.from({ length: 40 }, (_, i) => {
  const h = 6 + (i / 40) * 18
  return {
    time: i % 10 === 0 ? `${String(Math.floor(h)).padStart(2, "0")}:00` : "",
    value: 25 + Math.random() * 10 + Math.sin(i * 0.3) * 3,
  }
})

const shiftPerfData = [
  { name: "Shift 1", s1: 23600, s3: 21400 },
  { name: "Shift 2", s1: 21400, s3: 0 },
  { name: "Shift 3", s1: 21400, s3: 0 },
]

const productivityHeatmap = [
  { line: "Line 1", s1: [0.9, 0.85], s2: [0.8, 0.75], s3: [0.85, 0.8] },
  { line: "Line 2", s1: [0.7, 0.65], s2: [0.75, 0.7], s3: [0.8, 0.75] },
  { line: "Line 3", s1: [0.6, 0.55], s2: [0.65, 0.6], s3: [0.7, 0.65] },
  { line: "Line 4", s1: [0.8, 0.7], s2: [0.6, 0.55], s3: [0.5, 0.45] },
  { line: "Line 5", s1: [0.5, 0.45], s2: [0.55, 0.5], s3: [0.45, 0.4] },
]

function getShiftBadge(shift: string) {
  const map: Record<string, string> = {
    "Shift 1": "bg-[#0d1f33] text-[#4da6e8] border-[#1a3a5c]",
    "Shift 2": "bg-[#261a0d] text-[#e8922a] border-[#4a3015]",
    "Shift 3": "bg-[#0d2818] text-[#2dd881] border-[#1a4a2e]",
  }
  return map[shift] || "bg-[#1a2635] text-[#5a6a7a] border-[#2a3444]"
}

function getPriorityColor(p: string) {
  const map: Record<string, string> = {
    Running: "text-[#22c55e]",
    Maintenance: "text-[#e8922a]",
    Idle: "text-[#ef4444]",
  }
  return map[p] || "text-[#5a6a7a]"
}

function getPriorityDot(p: string) {
  const map: Record<string, string> = {
    Running: "bg-[#22c55e]",
    Maintenance: "bg-[#e8922a]",
    Idle: "bg-[#ef4444]",
  }
  return map[p] || "bg-[#5a6a7a]"
}

function getStatusIcon(p: string) {
  const map: Record<string, string> = {
    Running: "bg-[#22c55e]",
    Maintenance: "bg-[#ef4444]",
    Idle: "bg-[#ef4444]",
  }
  return map[p] || "bg-[#5a6a7a]"
}

const tooltipStyle = {
  backgroundColor: "#161b22",
  border: "1px solid #1e2d3d",
  borderRadius: "4px",
  color: "#c9d1d9",
  fontSize: 11,
  padding: "6px 10px",
}

export default function CommandCenter() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader
        title={
          <span>
            <span className="font-bold">Plant Production Command Center</span>
            <span className="font-normal text-[#8b949e]"> &mdash; </span>
            <span className="font-normal">10 Lines Overview</span>
          </span>
        }
        rightContent={
          <div className="hidden sm:flex items-center gap-3 text-[#6b7b8d]">
            <Signal className="w-3.5 h-3.5" />
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <span className="text-[#c9d1d9]">All Shifts</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </div>
            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[#c9d1d9]">04/25/2024</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </div>
          </div>
        }
      />

      <div className="p-3 sm:p-4 md:p-6 flex flex-col gap-4 md:gap-5">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {/* Total Sheets Produced */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-1">Total Sheets Produced</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">68,350</p>
            <div className="mt-1 flex justify-center">
              <Layers className="w-5 h-5 text-[#06b6d4]" />
            </div>
          </DashboardCard>

          {/* Total Power Consumption */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-1">
              Total Power Consumption <span className="text-[8px]">(kWh)</span>
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">10,580</p>
            <div className="mt-1 flex justify-center">
              <Zap className="w-5 h-5 text-[#e8922a]" />
            </div>
          </DashboardCard>

          {/* Overall Plant Utilization */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-1">
              Overall Plant Utilization <span className="text-[8px]">(%)</span>
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">87%</p>
            <div className="mt-2 w-full h-1.5 bg-[#131d2a] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: "87%", background: "linear-gradient(to right, #22c55e, #e8922a)" }} />
            </div>
          </DashboardCard>

          {/* Total Hammer Strokes */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-1">Total Hammer Strokes</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">48,260</p>
            <div className="mt-1 flex justify-center">
              <TrendingDown className="w-5 h-5 text-[#e8922a]" />
            </div>
          </DashboardCard>

          {/* Average Conveyor Speed */}
          <DashboardCard className="p-3 sm:p-4 text-center col-span-2 sm:col-span-1">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-1">Average Conveyor Speed</p>
            <div className="flex items-baseline justify-center gap-1">
              <p className="text-2xl sm:text-3xl font-bold text-[#c9d1d9]">45.8</p>
              <span className="text-[10px] sm:text-xs text-[#5a6a7a]">m/min</span>
              <Truck className="w-5 h-5 text-[#06b6d4] ml-1" />
            </div>
            <div className="mt-2 w-full h-1.5 bg-[#131d2a] rounded-full overflow-hidden flex">
              <div className="h-full bg-[#22c55e] rounded-l-full" style={{ width: "75%" }} />
              <div className="h-full bg-[#06b6d4]" style={{ width: "5%" }} />
            </div>
          </DashboardCard>
        </div>

        {/* Line Wise Table */}
        <DashboardCard className="p-3 sm:p-4">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9]">Line Wise</h3>
            <ChevronDown className="w-4 h-4 text-[#5a6a7a]" />
          </div>
          <div className="overflow-x-auto -mx-3 sm:-mx-4 px-3 sm:px-4">
            <table className="w-full text-xs sm:text-sm min-w-[800px]">
              <thead>
                <tr className="text-[#4a5568] text-[10px] sm:text-xs border-b border-[#1e2d3d]">
                  <th className="text-left pb-2 sm:pb-3 font-medium pr-3">Lines</th>
                  <th className="text-left pb-2 sm:pb-3 font-medium pr-3">Current Shift</th>
                  <th className="text-center pb-2 sm:pb-3 font-medium pr-3">Sheets Produced</th>
                  <th className="text-center pb-2 sm:pb-3 font-medium pr-3">Hammer Stroke Count</th>
                  <th className="text-center pb-2 sm:pb-3 font-medium pr-3">Conveyor Speed <span className="text-[8px]">(m/min)</span></th>
                  <th className="text-center pb-2 sm:pb-3 font-medium pr-3">Power Consumption</th>
                  <th className="text-left pb-2 sm:pb-3 font-medium pr-3">Status</th>
                  <th className="text-center pb-2 sm:pb-3 font-medium pr-3">Priority</th>
                  <th className="text-left pb-2 sm:pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {lineData.map((row, i) => (
                  <tr key={i} className="border-t border-[#1a2635]/80 hover:bg-[#131d2a]/50 transition-colors">
                    <td className="py-2.5 sm:py-3 text-[#c9d1d9] font-medium pr-3">{row.line}</td>
                    <td className="py-2.5 sm:py-3 pr-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] sm:text-xs font-medium border ${getShiftBadge(row.shift)}`}>
                        {row.shift}
                      </span>
                    </td>
                    <td className="py-2.5 sm:py-3 text-[#c9d1d9] text-center pr-3">
                      <span className="text-[#c9d1d9]">{row.sheets}</span>
                      <span className="text-[#5a6a7a] ml-3">{row.sheetsProd}</span>
                    </td>
                    <td className="py-2.5 sm:py-3 text-[#c9d1d9] text-center pr-3">{row.hammer}</td>
                    <td className="py-2.5 sm:py-3 text-center pr-3">
                      <span className="text-[#c9d1d9] font-semibold">{row.speed}</span>
                      <span className="text-[10px] text-[#5a6a7a] ml-0.5">m/min</span>
                    </td>
                    <td className="py-2.5 sm:py-3 text-center pr-3">
                      <span className="text-[#c9d1d9] font-semibold">{row.power}</span>
                      <span className="text-[10px] text-[#5a6a7a] ml-0.5">kWh</span>
                    </td>
                    <td className="py-2.5 sm:py-3 pr-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${getStatusIcon(row.status)}`} />
                        <span className="text-[#c9d1d9] text-[10px] sm:text-xs">{row.status}</span>
                      </div>
                    </td>
                    <td className="py-2.5 sm:py-3 text-center pr-3">
                      <div className={`w-2.5 h-2.5 rounded-full mx-auto ${getPriorityDot(row.priority)}`} />
                    </td>
                    <td className={`py-2.5 sm:py-3 text-[10px] sm:text-xs font-semibold ${getPriorityColor(row.priority)}`}>
                      {row.priority}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {/* Production Output Comparison */}
          <DashboardCard className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Production Output Comparison</h3>
            <div className="h-[100px] sm:h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={outputData} layout="vertical" margin={{ top: 0, right: 40, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="none" horizontal={false} />
                  <XAxis type="number" stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} hide />
                  <YAxis type="category" dataKey="name" stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} width={25} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value: number) => [`${(value / 1000).toFixed(1)}k`, "Output"]} />
                  <Bar dataKey="value" radius={[0, 3, 3, 0]} barSize={16} label={{ position: "right", fill: "#c9d1d9", fontSize: 10, formatter: (_: unknown, entry: { payload?: { label?: string } }) => entry?.payload?.label || "" }}>
                    {outputData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Power Consumption Across Shifts */}
          <DashboardCard className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Power Consumption Across Shifts</h3>
            <div className="h-[100px] sm:h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={powerAcrossShifts} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                  <XAxis dataKey="time" stroke="#4a5568" fontSize={8} tickLine={false} axisLine={{ stroke: "#1a2635" }} />
                  <YAxis stroke="#4a5568" fontSize={8} tickLine={false} axisLine={{ stroke: "#1a2635" }} domain={[20, 40]} ticks={[20, 30, 40]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="value" stroke="#e8922a" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Efficiency (Output per kWh) - Top */}
          <DashboardCard className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Efficiency (Output per kWh)</h3>
            <div className="flex flex-col gap-2">
              {[
                { shift: "Shift 1", v1: "6.88", v2: "6.84", c1: "#1a3a5c" },
                { shift: "Shift 2", v1: "6.28", v2: "6.44", c1: "#4a3015" },
                { shift: "Shift 3", v1: "6.28", v2: "6.44", c1: "#4a3015" },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[10px] sm:text-xs text-[#5a6a7a] w-12 sm:w-14 shrink-0">{row.shift}</span>
                  <span className="text-sm sm:text-base font-bold text-[#c9d1d9] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded" style={{ backgroundColor: row.c1 }}>
                    {row.v1}
                  </span>
                  <span className="bg-[#131d2a] border border-[#1e2d3d] text-sm sm:text-base font-bold text-[#c9d1d9] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded">
                    {row.v2}
                  </span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {/* Shift Production Performance */}
          <DashboardCard className="p-3 sm:p-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3">
              <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9]">Shift Production Performance</h3>
              <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-[#5a6a7a]">
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 bg-[#3b82f6] rounded-sm" />
                  <span>Shift 1</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 bg-[#e8922a] rounded-sm" />
                  <span>Shift 3</span>
                </div>
              </div>
            </div>
            <div className="h-[120px] sm:h-[140px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={shiftPerfData} margin={{ top: 10, right: 5, left: -15, bottom: 0 }}>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                  <XAxis dataKey="name" stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} />
                  <YAxis stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}` : String(v)} domain={[0, 60000]} ticks={[0, 20000, 40000, 60000]} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value: number) => [`${(value / 1000).toFixed(1)}k`, ""]} />
                  <Bar dataKey="s1" fill="#3b82f6" radius={[2, 2, 0, 0]} barSize={20} />
                  <Bar dataKey="s3" fill="#e8922a" radius={[2, 2, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Productivity Heatmap */}
          <DashboardCard className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Productivity by Line and Shift</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[10px] sm:text-xs">
                <thead>
                  <tr className="text-[#5a6a7a]">
                    <th className="text-left pb-2 font-medium w-16" />
                    <th className="text-center pb-2 font-medium">Shift 1</th>
                    <th className="text-center pb-2 font-medium">Shift 2</th>
                    <th className="text-center pb-2 font-medium">Shift 3</th>
                  </tr>
                </thead>
                <tbody>
                  {productivityHeatmap.map((row, i) => (
                    <tr key={i}>
                      <td className="py-1 text-[#5a6a7a] pr-2">{row.line}</td>
                      {[row.s1, row.s2, row.s3].map((vals, j) => (
                        <td key={j} className="py-1 text-center">
                          <div className="flex justify-center gap-0.5">
                            <div
                              className="w-6 h-4 sm:w-8 sm:h-5 rounded-sm"
                              style={{ backgroundColor: "#3b82f6", opacity: 0.25 + vals[0] * 0.75 }}
                            />
                            <div
                              className="w-6 h-4 sm:w-8 sm:h-5 rounded-sm"
                              style={{ backgroundColor: "#22c55e", opacity: 0.25 + vals[1] * 0.75 }}
                            />
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>

          {/* Efficiency Bottom */}
          <DashboardCard className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Efficiency (Output per kWh)</h3>
            <div className="flex flex-col gap-2 sm:gap-3">
              {[
                { shift: "Shift 1", v1: "6.8", v2: "6.4", c1: "#3b82f6" },
                { shift: "Shift 2", v1: "6.2", v2: "6.4", c1: "#e8922a" },
                { shift: "Shift 3", v1: "6.2", v2: "6.4", c1: "#e8922a" },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[10px] sm:text-xs text-[#5a6a7a] w-12 sm:w-14 shrink-0">{row.shift}</span>
                  <span
                    className="text-lg sm:text-xl md:text-2xl font-bold text-[#c9d1d9] px-3 sm:px-4 py-0.5 sm:py-1 rounded min-w-[50px] text-center"
                    style={{ backgroundColor: row.c1 }}
                  >
                    {row.v1}
                  </span>
                  <span className="bg-[#131d2a] border border-[#1e2d3d] text-lg sm:text-xl md:text-2xl font-bold text-[#c9d1d9] px-3 sm:px-4 py-0.5 sm:py-1 rounded min-w-[50px] text-center">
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
