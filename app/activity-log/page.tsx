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

// Full-width activity timeline
const timelineFull = Array.from({ length: 72 }, (_, i) => {
  const hour = 6 + (i / 72) * 9.5
  const isIdle = hour >= 14.5 && hour <= 15.2
  return {
    time: i % 8 === 0 ? `${String(Math.floor(6 + (i / 72) * 9.5)).padStart(2, "0")}:00` : "",
    running: isIdle ? 0 : 33 + Math.random() * 10,
    idle: isIdle ? 24 + Math.random() * 8 : 0,
  }
})

// Small sidebar activity timeline
const timelineSmall = Array.from({ length: 36 }, (_, i) => {
  const hour = 6 + (i / 36) * 9.5
  const isIdle = hour >= 13.5 && hour <= 15.2
  return {
    time: i % 6 === 0 ? `${String(Math.floor(6 + (i / 36) * 9.5)).padStart(2, "0")}:00` : "",
    running: isIdle ? 0 : 33 + Math.random() * 10,
    idle: isIdle ? 24 + Math.random() * 8 : 0,
  }
})

const tooltipStyle = {
  backgroundColor: "#161b22",
  border: "1px solid #1e2d3d",
  borderRadius: "4px",
  color: "#c9d1d9",
  fontSize: 11,
  padding: "6px 10px",
}

export default function ActivityLog() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader
        title={
          <span>
            Production Line <span className="font-normal text-[#8b949e]">&mdash;</span> Real-Time Activity Log
          </span>
        }
        rightContent={
          <div className="hidden sm:flex items-center gap-2 sm:gap-3 text-[#6b7b8d]">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <span className="text-xs sm:text-sm text-[#c9d1d9] font-medium">15:04</span>
            <span className="text-xs sm:text-sm text-[#6b7b8d]">Supervisor</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </div>
        }
      />

      <div className="p-3 sm:p-4 md:p-6 flex flex-col gap-4 md:gap-5">
        {/* Main content area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          {/* Left: Search + Activity Log */}
          <div className="lg:col-span-2 flex flex-col gap-3 sm:gap-4">
            {/* Search Bar */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex-1 flex items-center gap-2 bg-[#0f1923] border border-[#1e2d3d] rounded-md px-3 sm:px-4 py-2 sm:py-2.5">
                <Search className="w-4 h-4 text-[#4a5568] shrink-0" />
                <span className="text-xs sm:text-sm text-[#4a5568]">Search...</span>
              </div>
              <button className="bg-[#0f1923] border border-[#1e2d3d] rounded-md p-2 sm:p-2.5 text-[#4a5568] hover:text-[#c9d1d9] transition-colors shrink-0">
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Activity Log Table */}
            <DashboardCard className="p-3 sm:p-4">
              <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3 sm:mb-4">Activity Log</h3>
              <div className="overflow-x-auto -mx-3 sm:-mx-4 px-3 sm:px-4">
                <table className="w-full text-xs sm:text-sm min-w-[600px]">
                  <thead>
                    <tr className="text-[#4a5568] text-[10px] sm:text-xs border-b border-[#1e2d3d]">
                      <th className="text-left pb-2 sm:pb-3 font-medium pr-4">Timestamp</th>
                      <th className="text-left pb-2 sm:pb-3 font-medium pr-4">Event Type</th>
                      <th className="text-left pb-2 sm:pb-3 font-medium pr-4">Sensor Triggered</th>
                      <th className="text-left pb-2 sm:pb-3 font-medium pr-4">Value</th>
                      <th className="text-left pb-2 sm:pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activityLogData.map((row, i) => (
                      <tr key={i} className="border-t border-[#1a2635]/80 hover:bg-[#131d2a]/50 transition-colors">
                        <td className="py-2 sm:py-2.5 text-[#c9d1d9] font-medium pr-4 whitespace-nowrap">{row.timestamp}</td>
                        <td className="py-2 sm:py-2.5 text-[#c9d1d9] pr-4 whitespace-nowrap">{row.eventType}</td>
                        <td className="py-2 sm:py-2.5 text-[#5a6a7a] pr-4 whitespace-nowrap">{row.sensor}</td>
                        <td className="py-2 sm:py-2.5 text-[#c9d1d9] font-semibold pr-4 whitespace-nowrap">{row.value}</td>
                        <td className="py-2 sm:py-2.5">
                          <span
                            className={`inline-block px-2.5 sm:px-3 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-medium border ${
                              row.status === "In Progress"
                                ? "bg-[#0d2818] text-[#2dd881] border-[#1a4a2e]"
                                : "bg-[#0d1f33] text-[#4da6e8] border-[#1a3a5c]"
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
          <div className="flex flex-col gap-3 sm:gap-4">
            <DashboardCard className="p-3 sm:p-4">
              <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3 sm:mb-4">Production Summary</h3>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="bg-[#131d2a] border border-[#1e2d3d] rounded-md p-2.5 sm:p-3 text-center">
                  <p className="text-[9px] sm:text-[10px] text-[#5a6a7a] mb-1">Total Coils Processed</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#c9d1d9]">82</p>
                </div>
                <div className="bg-[#131d2a] border border-[#1e2d3d] rounded-md p-2.5 sm:p-3 text-center">
                  <p className="text-[9px] sm:text-[10px] text-[#5a6a7a] mb-1">Total Sheets Cut</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#c9d1d9]">6,240</p>
                </div>
                <div className="bg-[#131d2a] border border-[#1e2d3d] rounded-md p-2.5 sm:p-3 text-center">
                  <p className="text-[9px] sm:text-[10px] text-[#5a6a7a] mb-1">Average Conveyor Speed</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#c9d1d9]">
                    45.1 <span className="text-[9px] sm:text-[10px] font-normal text-[#5a6a7a]">m/min</span>
                  </p>
                </div>
                <div className="bg-[#131d2a] border border-[#1e2d3d] rounded-md p-2.5 sm:p-3 text-center">
                  <p className="text-[9px] sm:text-[10px] text-[#5a6a7a] mb-1">Total Energy Consumed</p>
                  <div className="flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e8922a]" />
                    <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#c9d1d9]">
                      1,640 <span className="text-[9px] sm:text-[10px] font-normal text-[#5a6a7a]">kWh</span>
                    </p>
                  </div>
                </div>
              </div>
            </DashboardCard>

            {/* Small Activity Timeline */}
            <DashboardCard className="p-3 sm:p-4">
              <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-2 sm:mb-3">Activity Timeline</h3>
              <div className="h-[100px] sm:h-[120px] md:h-[140px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timelineSmall} barSize={4} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                    <XAxis
                      dataKey="time"
                      stroke="#4a5568"
                      fontSize={8}
                      tickLine={false}
                      axisLine={{ stroke: "#1a2635" }}
                    />
                    <YAxis
                      stroke="#4a5568"
                      fontSize={8}
                      tickLine={false}
                      axisLine={{ stroke: "#1a2635" }}
                      ticks={[20, 40, 50]}
                    />
                    <Bar dataKey="running" stackId="a" fill="#22c55e" radius={[1, 1, 0, 0]} />
                    <Bar dataKey="idle" stackId="a" fill="#e8922a" radius={[1, 1, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </DashboardCard>
          </div>
        </div>

        {/* Bottom: Full Activity Timeline */}
        <DashboardCard className="p-3 sm:p-4">
          <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3 sm:mb-4">Activity Timeline</h3>
          <div className="h-[120px] sm:h-[140px] md:h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineFull} barSize={6} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                <XAxis
                  dataKey="time"
                  stroke="#4a5568"
                  fontSize={9}
                  tickLine={false}
                  axisLine={{ stroke: "#1a2635" }}
                />
                <YAxis
                  stroke="#4a5568"
                  fontSize={9}
                  tickLine={false}
                  axisLine={{ stroke: "#1a2635" }}
                  ticks={[20, 40, 60]}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="running" stackId="a" fill="#22c55e" radius={[1, 1, 0, 0]} />
                <Bar dataKey="idle" stackId="a" fill="#e8922a" radius={[1, 1, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-5 sm:gap-6 mt-2 sm:mt-3">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 bg-[#22c55e] rounded-sm" />
              <span className="text-xs sm:text-sm text-[#c9d1d9]">Running</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 bg-[#e8922a] rounded-sm" />
              <span className="text-xs sm:text-sm text-[#c9d1d9]">Idle</span>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}
