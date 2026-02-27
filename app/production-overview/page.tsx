"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardCard } from "@/components/dashboard-card"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  ReferenceLine,
} from "recharts"
import { Clock } from "lucide-react"

const sheetCountData = [
  { time: "06:30", value: 1050 },
  { time: "07:00", value: 1100 },
  { time: "07:15", value: 1000 },
  { time: "07:30", value: 1150 },
  { time: "07:45", value: 1200 },
  { time: "08:00", value: 1350 },
  { time: "08:15", value: 1500 },
  { time: "08:30", value: 1650 },
  { time: "08:45", value: 1700 },
  { time: "09:00", value: 1750 },
  { time: "09:15", value: 1800 },
  { time: "09:30", value: 1700 },
  { time: "09:45", value: 1650 },
  { time: "10:00", value: 1600 },
  { time: "10:15", value: 1550 },
  { time: "10:30", value: 1500 },
  { time: "11:00", value: 1400 },
  { time: "11:30", value: 1500 },
  { time: "12:00", value: 1550 },
  { time: "12:30", value: 1500 },
  { time: "13:00", value: 1600 },
  { time: "13:15", value: 1700 },
  { time: "13:30", value: 1750 },
  { time: "13:45", value: 1600 },
  { time: "14:00", value: 1550 },
]

const hourlyOutputData = [
  { time: "07:00", value: 800 },
  { time: "08:00", value: 850 },
  { time: "09:00", value: 1200 },
  { time: "10:00", value: 1050 },
  { time: "11:00", value: 1100 },
  { time: "12:00", value: 950 },
  { time: "12:00 ", value: 1000 },
  { time: "13:00", value: 900 },
  { time: "14:00", value: 700 },
  { time: "15:00", value: 500 },
]

const powerData = Array.from({ length: 50 }, (_, i) => {
  const t = 6.5 + (i / 49) * 9
  const h = Math.floor(t)
  const m = Math.round((t - h) * 60)
  return {
    time: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    value: 290 + Math.sin(i * 0.15) * 30 + Math.random() * 20 + (i > 25 ? 30 : 0),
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

export default function ProductionOverview() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader
        title={
          <span>
            Rotary Line <span className="font-normal text-[#8b949e]">&mdash;</span> Shift 1 Production Overview
          </span>
        }
      />

      <div className="p-3 sm:p-4 md:p-6 flex flex-col gap-4 md:gap-5">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {/* Total Sheets Processed */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] mb-1 font-medium">Total Sheets Processed</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">12,450</p>
            <div className="mt-2 inline-block bg-[#131d2a] border border-[#1e2d3d] rounded px-2 py-0.5">
              <span className="text-[9px] sm:text-[10px] text-[#5a6a7a]">Proximity Sensor Count</span>
            </div>
          </DashboardCard>

          {/* Hammer Stroke Count */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] mb-1 font-medium">Hammer Stroke Count</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">8,920</p>
          </DashboardCard>

          {/* Conveyor Belt Speed */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] mb-1 font-medium">Conveyor Belt Speed</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">
              45.0 <span className="text-xs sm:text-sm font-normal text-[#6b7b8d]">m/min</span>
            </p>
          </DashboardCard>

          {/* Total Power Consumption */}
          <DashboardCard className="p-3 sm:p-4 text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] mb-1 font-medium">Total Power Consumption</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">
              3,280 <span className="text-xs sm:text-sm font-normal text-[#6b7b8d]">kWh</span>
            </p>
          </DashboardCard>

          {/* Machine Utilization */}
          <DashboardCard className="p-3 sm:p-4 text-center col-span-2 sm:col-span-1">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] mb-1 font-medium">Machine Utilization</p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#c9d1d9] tracking-tight">86%</p>
            <div className="mt-2 w-full h-1.5 bg-[#131d2a] rounded-full overflow-hidden">
              <div className="h-full bg-[#f59e0b] rounded-full" style={{ width: "86%" }} />
            </div>
          </DashboardCard>
        </div>

        {/* Charts Row: Sheet Count + Hourly Output */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-5">
          {/* Sheet Count Over Time - area chart */}
          <DashboardCard className="lg:col-span-3 p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-4">Sheet Count Over Time</h3>
            <div className="h-[220px] sm:h-[260px] md:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sheetCountData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="sheetGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2d7dd2" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#2d7dd2" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                  <XAxis
                    dataKey="time"
                    stroke="#4a5568"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    interval={3}
                  />
                  <YAxis
                    stroke="#4a5568"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    tickFormatter={(v) => {
                      if (v >= 1000) return `${(v / 1000).toFixed(1)}k`
                      return String(v)
                    }}
                    domain={[500, 2500]}
                    ticks={[500, 1000, 1500, 2000, 2500]}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3d8bd4"
                    strokeWidth={2}
                    fill="url(#sheetGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Hourly Production Output - bar chart */}
          <DashboardCard className="lg:col-span-2 p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-0.5">Hourly Production Output</h3>
            <p className="text-[10px] text-[#5a6a7a] mb-3">Sheets</p>
            <div className="h-[220px] sm:h-[260px] md:h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyOutputData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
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
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    tickFormatter={(v) => {
                      if (v >= 1000) return `${(v / 1000).toFixed(1)}k`
                      return String(v)
                    }}
                    ticks={[0, 400, 800, 1000, 1200, 1400]}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="value" fill="#e8922a" radius={[2, 2, 0, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>

        {/* Bottom Row: Shift Time + Power Consumption */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {/* Shift Time */}
          <DashboardCard className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3 sm:mb-4">Shift Time</h3>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-[#4a5568] flex items-center justify-center">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#6b7b8d]" />
              </div>
              <span className="text-lg sm:text-xl md:text-2xl font-bold text-[#c9d1d9] tracking-wide">06:30 &ndash; 15:00</span>
            </div>
          </DashboardCard>

          {/* Power Consumption */}
          <DashboardCard className="md:col-span-2 p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-0.5">Power Consumption</h3>
            <p className="text-[10px] text-[#5a6a7a] mb-2">kw</p>
            <div className="h-[110px] sm:h-[130px] md:h-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={powerData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="time"
                    stroke="#4a5568"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    interval={9}
                  />
                  <YAxis
                    stroke="#4a5568"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <ReferenceLine y={300} stroke="#2a3444" strokeDasharray="6 4" />
                  <ReferenceLine y={330} stroke="#2a3444" strokeDasharray="6 4" />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#e8922a"
                    strokeWidth={1.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}
