"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardCard } from "@/components/dashboard-card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell,
} from "recharts"
import { Search, SlidersHorizontal, Signal, Wifi, ChevronDown, Clock } from "lucide-react"

const activityLogData = [
  { timestamp: "15:03:52", eventType: "Coil Loaded", sensor: "Proximity Sensor", value: "75", status: "In Progress" },
  { timestamp: "15:02:18", eventType: "Sheet Detected", sensor: "Proximity Sensor", value: "908", status: "Completed" },
  { timestamp: "15:01:45", eventType: "Hammer Stroke Cou", sensor: "Proximity Sensor", value: "45.2", status: "In Progress" },
  { timestamp: "14:58:01", eventType: "Coil Loaded", sensor: "Proximity Sensor", value: "193", status: "Completed" },
  { timestamp: "14:56:33", eventType: "Coil Unloaded", sensor: "Conveyor Speed Sens", value: "34.10 m/min", status: "Completed" },
  { timestamp: "14:53:18", eventType: "Hammer Stroke Cou", sensor: "Proximity Sensor", value: "96", status: "Completed" },
  { timestamp: "14:52:05", eventType: "Coil Loaded", sensor: "Proximity Sensor", value: "65.7", status: "Completed" },
  { timestamp: "14:50:27", eventType: "Coil Unloaded", sensor: "Conveyor Speed Sens", value: "45.1", status: "Completed" },
  { timestamp: "14:48:00", eventType: "Sheet Detected", sensor: "Proximity Sensor", value: "86.5 m/min", status: "Completed" },
]

// Activity timeline data - each bar represents running or idle state
const timelineDataLarge = Array.from({ length: 60 }, (_, i) => {
  const hour = Math.floor(i / 6.67) + 6
  const min = Math.floor((i % 6.67) * 9)
  const isIdle = (i > 48 && i < 55)
  return {
    time: `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`,
    running: isIdle ? 0 : 35 + Math.random() * 10,
    idle: isIdle ? 25 + Math.random() * 10 : 0,
  }
})

const timelineDataSmall = Array.from({ length: 30 }, (_, i) => {
  const hour = Math.floor(i / 3.33) + 6
  const isIdle = (i > 24 && i < 28)
  return {
    time: `${String(hour).padStart(2, "0")}:00`,
    running: isIdle ? 0 : 35 + Math.random() * 8,
    idle: isIdle ? 22 + Math.random() * 8 : 0,
  }
})

export default function ActivityLog() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader
        title="Production Line &mdash; Real-Time Activity Log"
        rightContent={
          <div className="flex items-center gap-3 text-[#8b949e]">
            <Signal className="w-4 h-4" />
            <Wifi className="w-4 h-4" />
            <span className="text-sm text-[#e6edf3] font-medium">15:04</span>
            <span className="text-sm">Supervisor</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        }
      />

      <div className="p-4 md:p-6 flex flex-col gap-5">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Left: Search + Activity Log */}
          <div className="md:col-span-2 flex flex-col gap-4">
            {/* Search Bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2 bg-[#161b22] border border-[#2a3444] rounded-lg px-4 py-2.5">
                <Search className="w-4 h-4 text-[#8b949e]" />
                <span className="text-sm text-[#8b949e]">Search...</span>
              </div>
              <button className="bg-[#161b22] border border-[#2a3444] rounded-lg p-2.5 text-[#8b949e] hover:text-[#e6edf3] transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Activity Log Table */}
            <DashboardCard className="p-4">
              <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Activity Log</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-[#8b949e] text-xs">
                      <th className="text-left pb-3 font-medium">Timestamp</th>
                      <th className="text-left pb-3 font-medium">Event Type</th>
                      <th className="text-left pb-3 font-medium">Sensor Triggered</th>
                      <th className="text-left pb-3 font-medium">Value</th>
                      <th className="text-left pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activityLogData.map((row, i) => (
                      <tr key={i} className="border-t border-[#2a3444]/50">
                        <td className="py-2.5 text-[#e6edf3]">{row.timestamp}</td>
                        <td className="py-2.5 text-[#e6edf3]">{row.eventType}</td>
                        <td className="py-2.5 text-[#8b949e]">{row.sensor}</td>
                        <td className="py-2.5 text-[#e6edf3] font-medium">{row.value}</td>
                        <td className="py-2.5">
                          <span
                            className={`px-3 py-1 rounded text-xs font-medium ${
                              row.status === "In Progress"
                                ? "bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30"
                                : "bg-[#3b82f6]/20 text-[#3b82f6] border border-[#3b82f6]/30"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DashboardCard>
          </div>

          {/* Right: Production Summary + Mini Timeline */}
          <div className="flex flex-col gap-4">
            <DashboardCard className="p-4">
              <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Production Summary</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#1c2333] border border-[#2a3444] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#8b949e] mb-1">Total Coils Processed</p>
                  <p className="text-2xl font-bold text-[#e6edf3]">82</p>
                </div>
                <div className="bg-[#1c2333] border border-[#2a3444] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#8b949e] mb-1">Total Sheets Cut</p>
                  <p className="text-2xl font-bold text-[#e6edf3]">6,240</p>
                </div>
                <div className="bg-[#1c2333] border border-[#2a3444] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#8b949e] mb-1">Average Conveyor Speed</p>
                  <p className="text-2xl font-bold text-[#e6edf3]">
                    45.1 <span className="text-xs font-normal text-[#8b949e]">m/min</span>
                  </p>
                </div>
                <div className="bg-[#1c2333] border border-[#2a3444] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#8b949e] mb-1">Total Energy Consumed</p>
                  <div className="flex items-center justify-center gap-1">
                    <Clock className="w-4 h-4 text-[#f59e0b]" />
                    <p className="text-2xl font-bold text-[#e6edf3]">
                      1,640 <span className="text-xs font-normal text-[#8b949e]">kWh</span>
                    </p>
                  </div>
                </div>
              </div>
            </DashboardCard>

            {/* Small Activity Timeline */}
            <DashboardCard className="p-4">
              <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Activity Timeline</h3>
              <div className="h-[140px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timelineDataSmall} barSize={6}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                    <XAxis
                      dataKey="time"
                      stroke="#8b949e"
                      fontSize={9}
                      tickLine={false}
                      axisLine={{ stroke: "#2a3444" }}
                      interval={4}
                    />
                    <YAxis
                      stroke="#8b949e"
                      fontSize={9}
                      tickLine={false}
                      axisLine={{ stroke: "#2a3444" }}
                    />
                    <Bar dataKey="running" stackId="a" fill="#10b981" />
                    <Bar dataKey="idle" stackId="a" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </DashboardCard>
          </div>
        </div>

        {/* Bottom: Full Activity Timeline */}
        <DashboardCard className="p-4">
          <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Activity Timeline</h3>
          <div className="h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineDataLarge} barSize={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                <XAxis
                  dataKey="time"
                  stroke="#8b949e"
                  fontSize={10}
                  tickLine={false}
                  axisLine={{ stroke: "#2a3444" }}
                  interval={5}
                />
                <YAxis
                  stroke="#8b949e"
                  fontSize={10}
                  tickLine={false}
                  axisLine={{ stroke: "#2a3444" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c2333",
                    border: "1px solid #2a3444",
                    borderRadius: "6px",
                    color: "#e6edf3",
                  }}
                />
                <Bar dataKey="running" stackId="a" fill="#10b981" name="Running" />
                <Bar dataKey="idle" stackId="a" fill="#f59e0b" name="Idle" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-3">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#10b981] rounded-sm" />
              <span className="text-sm text-[#e6edf3]">Running</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#f59e0b] rounded-sm" />
              <span className="text-sm text-[#e6edf3]">Idle</span>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}
