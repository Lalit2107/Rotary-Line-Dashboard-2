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
  { time: "12:00b", value: 1000 },
  { time: "13:00", value: 900 },
  { time: "14:00", value: 700 },
  { time: "15:00", value: 500 },
]

const powerConsumptionData = [
  { time: "06:30", value: 280 },
  { time: "07:00", value: 300 },
  { time: "07:30", value: 290 },
  { time: "08:00", value: 310 },
  { time: "08:30", value: 320 },
  { time: "09:00", value: 300 },
  { time: "09:30", value: 310 },
  { time: "10:00", value: 330 },
  { time: "10:30", value: 320 },
  { time: "11:00", value: 340 },
  { time: "11:30", value: 350 },
  { time: "12:00", value: 380 },
  { time: "12:30", value: 360 },
  { time: "13:00", value: 350 },
  { time: "13:30", value: 370 },
  { time: "14:00", value: 360 },
  { time: "14:30", value: 350 },
  { time: "15:00", value: 370 },
  { time: "15:30", value: 380 },
]

export default function ProductionOverview() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader title="Rotary Line &mdash; Shift 1 Production Overview" />

      <div className="p-4 md:p-6 flex flex-col gap-5">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Total Sheets Processed</p>
            <p className="text-3xl font-bold text-[#e6edf3]">12,450</p>
            <div className="mt-2 inline-block bg-[#1c2333] border border-[#2a3444] rounded px-2 py-0.5 text-xs text-[#8b949e]">
              Proximity Sensor Count
            </div>
          </DashboardCard>
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Hammer Stroke Count</p>
            <p className="text-3xl font-bold text-[#e6edf3]">8,920</p>
          </DashboardCard>
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Conveyor Belt Speed</p>
            <p className="text-3xl font-bold text-[#e6edf3]">
              45.0 <span className="text-sm font-normal text-[#8b949e]">m/min</span>
            </p>
          </DashboardCard>
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Total Power Consumption</p>
            <p className="text-3xl font-bold text-[#e6edf3]">
              3,280 <span className="text-sm font-normal text-[#8b949e]">kWh</span>
            </p>
          </DashboardCard>
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-1">Machine Utilization</p>
            <p className="text-3xl font-bold text-[#e6edf3]">86%</p>
            <div className="mt-2 w-full h-2 bg-[#1c2333] rounded-full overflow-hidden">
              <div className="h-full bg-[#f59e0b] rounded-full" style={{ width: "86%" }} />
            </div>
          </DashboardCard>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          {/* Sheet Count Over Time */}
          <DashboardCard className="md:col-span-3 p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Sheet Count Over Time</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sheetCountData}>
                  <defs>
                    <linearGradient id="sheetGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis
                    dataKey="time"
                    stroke="#8b949e"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                  />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#sheetGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Hourly Production Output */}
          <DashboardCard className="md:col-span-2 p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-1">Hourly Production Output</h3>
            <p className="text-xs text-[#8b949e] mb-3">Sheets</p>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyOutputData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis
                    dataKey="time"
                    stroke="#8b949e"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                  />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                  />
                  <Bar dataKey="value" fill="#f59e0b" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Shift Time */}
          <DashboardCard className="p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Shift Time</h3>
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-[#8b949e]" />
              <span className="text-xl font-semibold text-[#e6edf3]">06:30 &ndash; 15:00</span>
            </div>
          </DashboardCard>

          {/* Power Consumption */}
          <DashboardCard className="md:col-span-2 p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-1">Power Consumption</h3>
            <p className="text-xs text-[#8b949e] mb-2">kw</p>
            <div className="h-[140px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={powerConsumptionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis
                    dataKey="time"
                    stroke="#8b949e"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                  />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#f59e0b"
                    strokeWidth={2}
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
