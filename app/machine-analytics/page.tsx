"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardCard } from "@/components/dashboard-card"
import {
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { AlertTriangle, MoreHorizontal, CheckCircle, Clock } from "lucide-react"

// Scatter plot data for Hammer Strokes vs Power Consumption
const scatterData = Array.from({ length: 80 }, (_, i) => ({
  x: 50 + Math.random() * 700,
  y: 10 + (50 + Math.random() * 700) * 0.15 + (Math.random() - 0.5) * 20,
}))

// Conveyor speed variation data (small chart)
const speedVariationSmall = Array.from({ length: 30 }, (_, i) => {
  const hour = 6.5 + (i / 30) * 9
  const h = Math.floor(hour)
  const m = Math.floor((hour % 1) * 60)
  return {
    time: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    value: 35 + Math.random() * 15 + Math.sin(i * 0.3) * 5,
  }
})

// Conveyor speed variation data (large chart)
const speedVariationLarge = Array.from({ length: 80 }, (_, i) => {
  const hour = 6.5 + (i / 80) * 10
  const h = Math.floor(hour)
  const m = Math.floor((hour % 1) * 60)
  return {
    time: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    value: 40 + Math.random() * 15 + Math.sin(i * 0.2) * 5,
  }
})

function GaugeSVG({
  value,
  max,
  unit,
  label,
  colorStops,
}: {
  value: number
  max: number
  unit: string
  label: string
  colorStops: { offset: string; color: string }[]
}) {
  const angle = (value / max) * 240 - 120
  const radius = 70
  const cx = 100
  const cy = 95

  const arcPath = (startAngle: number, endAngle: number, r: number) => {
    const startRad = ((startAngle - 90) * Math.PI) / 180
    const endRad = ((endAngle - 90) * Math.PI) / 180
    const x1 = cx + r * Math.cos(startRad)
    const y1 = cy + r * Math.sin(startRad)
    const x2 = cx + r * Math.cos(endRad)
    const y2 = cy + r * Math.sin(endRad)
    const largeArc = endAngle - startAngle > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`
  }

  const needleRad = ((angle - 90) * Math.PI) / 180
  const needleLen = radius - 15
  const nx = cx + needleLen * Math.cos(needleRad)
  const ny = cy + needleLen * Math.sin(needleRad)

  const gradientId = `gauge-grad-${label.replace(/\s/g, "")}`

  return (
    <svg viewBox="0 0 200 150" className="w-full h-full">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          {colorStops.map((s, i) => (
            <stop key={i} offset={s.offset} stopColor={s.color} />
          ))}
        </linearGradient>
      </defs>

      {/* Background arc */}
      <path d={arcPath(-120, 120, radius)} fill="none" stroke="#2a3444" strokeWidth="12" strokeLinecap="round" />

      {/* Colored arc */}
      <path
        d={arcPath(-120, angle, radius)}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Tick marks */}
      {Array.from({ length: 9 }, (_, i) => {
        const tickAngle = -120 + (i / 8) * 240
        const tickRad = ((tickAngle - 90) * Math.PI) / 180
        const innerR = radius + 8
        const outerR = radius + 14
        return (
          <line
            key={i}
            x1={cx + innerR * Math.cos(tickRad)}
            y1={cy + innerR * Math.sin(tickRad)}
            x2={cx + outerR * Math.cos(tickRad)}
            y2={cy + outerR * Math.sin(tickRad)}
            stroke="#8b949e"
            strokeWidth="1"
          />
        )
      })}

      {/* Tick labels */}
      {Array.from({ length: 5 }, (_, i) => {
        const tickVal = Math.round((i / 4) * max)
        const tickAngle = -120 + (i / 4) * 240
        const tickRad = ((tickAngle - 90) * Math.PI) / 180
        const labelR = radius + 22
        return (
          <text
            key={i}
            x={cx + labelR * Math.cos(tickRad)}
            y={cy + labelR * Math.sin(tickRad)}
            fill="#8b949e"
            fontSize="8"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {tickVal}
          </text>
        )
      })}

      {/* Needle */}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#e6edf3" strokeWidth="2" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="5" fill="#1c2333" stroke="#e6edf3" strokeWidth="2" />

      {/* Value text */}
      <text x={cx} y={cy + 28} fill="#e6edf3" fontSize="24" fontWeight="bold" textAnchor="middle">
        {value}
      </text>
      <text x={cx} y={cy + 42} fill="#8b949e" fontSize="10" textAnchor="middle">
        {unit}
      </text>
    </svg>
  )
}

export default function MachineAnalytics() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader title="Rotary Machine Analytics" />

      <div className="p-4 md:p-6 flex flex-col gap-5">
        {/* Top Row - Gauges and KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {/* Conveyor Speed Gauge */}
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-2">Conveyor Speed</p>
            <div className="h-[130px]">
              <GaugeSVG
                value={45.2}
                max={60}
                unit="m/min"
                label="Conveyor Speed"
                colorStops={[
                  { offset: "0%", color: "#10b981" },
                  { offset: "50%", color: "#10b981" },
                  { offset: "75%", color: "#f59e0b" },
                  { offset: "100%", color: "#f85149" },
                ]}
              />
            </div>
          </DashboardCard>

          {/* Real-time Power Load Gauge */}
          <DashboardCard className="p-4 text-center">
            <p className="text-xs text-[#8b949e] mb-2">Real-time Power Load</p>
            <div className="h-[130px]">
              <GaugeSVG
                value={428}
                max={600}
                unit="kw"
                label="Power Load"
                colorStops={[
                  { offset: "0%", color: "#10b981" },
                  { offset: "40%", color: "#f59e0b" },
                  { offset: "70%", color: "#f97316" },
                  { offset: "100%", color: "#f85149" },
                ]}
              />
            </div>
          </DashboardCard>

          {/* Hammer Strokes per Minute */}
          <DashboardCard className="p-4 text-center flex flex-col justify-center">
            <p className="text-xs text-[#8b949e] mb-2">Hammer Strokes per Minute</p>
            <p className="text-4xl font-bold text-[#e6edf3]">94</p>
            <p className="text-[10px] text-[#8b949e] mt-1 uppercase tracking-wider">HAMMER STROKES PER MINUTE</p>
          </DashboardCard>

          {/* Efficiency */}
          <DashboardCard className="p-4 text-center flex flex-col justify-center">
            <p className="text-xs text-[#8b949e] mb-2">Efficiency</p>
            <div className="flex items-center justify-center gap-2">
              <p className="text-4xl font-bold text-[#e6edf3]">87.4</p>
              <span className="text-[#f59e0b] text-lg">&#x1F4A1;</span>
            </div>
            <p className="text-[10px] text-[#8b949e] mt-1 uppercase tracking-wider">OUTPUT PER KWH</p>
          </DashboardCard>

          {/* Downtime */}
          <DashboardCard className="p-4">
            <p className="text-xs text-[#8b949e] mb-3">Downtime</p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#10b981]" />
                <span className="text-lg font-semibold text-[#10b981]">Running</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#8b949e]" />
                <span className="text-sm text-[#8b949e]">Idle</span>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          {/* Conveyor Speed Variation (small) */}
          <DashboardCard className="md:col-span-2 p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Conveyor Speed Variation</h3>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={speedVariationSmall}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis
                    dataKey="time"
                    stroke="#8b949e"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    interval={5}
                  />
                  <YAxis
                    stroke="#8b949e"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    domain={[20, 60]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1c2333",
                      border: "1px solid #2a3444",
                      borderRadius: "6px",
                      color: "#e6edf3",
                    }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Hammer Strokes vs Power Consumption (scatter) */}
          <DashboardCard className="md:col-span-2 p-4">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Hammer Strokes vs Power Consumption</h3>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name="Power (kW)"
                    stroke="#8b949e"
                    fontSize={10}
                    tickLine={false}
                    axisLine={{ stroke: "#2a3444" }}
                    label={{ value: "Power Consumption (kW)", position: "bottom", fill: "#8b949e", fontSize: 10, offset: -5 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name="Strokes"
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
                    cursor={{ strokeDasharray: "3 3" }}
                  />
                  <Scatter data={scatterData} fill="#06b6d4" fillOpacity={0.6} r={3} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Alerts Panel */}
          <DashboardCard className="md:col-span-1 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#e6edf3]">Alerts</h3>
              <MoreHorizontal className="w-4 h-4 text-[#8b949e]" />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-[#f59e0b] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#f59e0b]">Overload Warning</p>
                  <p className="text-xs text-[#8b949e]">High power load detected.</p>
                  <p className="text-xs text-[#f59e0b] mt-1">14:35</p>
                </div>
                <MoreHorizontal className="w-4 h-4 text-[#8b949e] shrink-0 ml-auto" />
              </div>

              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-[#3b82f6] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#3b82f6]">Low Speed Alert</p>
                  <p className="text-xs text-[#8b949e]">Conveyor speed dropped below 10 m/min.</p>
                  <p className="text-xs text-[#10b981] mt-1">08:20</p>
                </div>
                <MoreHorizontal className="w-4 h-4 text-[#8b949e] shrink-0 ml-auto" />
              </div>

              <button className="mt-2 self-end border border-[#10b981] text-[#10b981] px-4 py-1.5 rounded text-xs font-medium hover:bg-[#10b981]/10 transition-colors">
                RESET
              </button>
            </div>
          </DashboardCard>
        </div>

        {/* Bottom - Full Width Conveyor Speed Variation */}
        <DashboardCard className="p-4">
          <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Conveyor Speed Variation</h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={speedVariationLarge}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3444" />
                <XAxis
                  dataKey="time"
                  stroke="#8b949e"
                  fontSize={10}
                  tickLine={false}
                  axisLine={{ stroke: "#2a3444" }}
                  interval={10}
                />
                <YAxis
                  stroke="#8b949e"
                  fontSize={10}
                  tickLine={false}
                  axisLine={{ stroke: "#2a3444" }}
                  domain={[20, 60]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c2333",
                    border: "1px solid #2a3444",
                    borderRadius: "6px",
                    color: "#e6edf3",
                  }}
                />
                <Line type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}
