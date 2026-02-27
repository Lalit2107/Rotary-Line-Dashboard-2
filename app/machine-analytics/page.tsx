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
import { AlertTriangle, MoreHorizontal, Settings, MinusCircle, Clock } from "lucide-react"

// Scatter plot data
const scatterData = Array.from({ length: 90 }, (_, i) => ({
  x: 20 + Math.random() * 700,
  y: 10 + (20 + Math.random() * 700) * 0.14 + (Math.random() - 0.5) * 18,
}))

// Conveyor speed variation (small)
const speedSmall = Array.from({ length: 40 }, (_, i) => {
  const t = 6.5 + (i / 39) * 9
  return {
    time: i % 8 === 0 ? `${String(Math.floor(t)).padStart(2, "0")}:${t % 1 > 0.3 ? "30" : "00"}` : "",
    value: 30 + Math.random() * 12 + Math.sin(i * 0.25) * 8,
  }
})

// Conveyor speed variation (full width)
const speedFull = Array.from({ length: 100 }, (_, i) => {
  const t = 6.5 + (i / 99) * 10
  return {
    time: i % 15 === 0 ? `${String(Math.floor(t)).padStart(2, "0")}:${t % 1 > 0.3 ? "30" : "00"}` : "",
    value: 42 + Math.random() * 12 + Math.sin(i * 0.15) * 6,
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

function GaugeSVG({
  value,
  max,
  unit,
  colorStops,
}: {
  value: number
  max: number
  unit: string
  colorStops: { offset: string; color: string }[]
}) {
  const percentage = value / max
  const startAngle = -225
  const endAngle = 45
  const totalSweep = endAngle - startAngle // 270 degrees
  const currentAngle = startAngle + percentage * totalSweep
  const cx = 100
  const cy = 100
  const radius = 72

  const polarToCartesian = (angle: number, r: number) => {
    const rad = (angle * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  const describeArc = (start: number, end: number, r: number) => {
    const s = polarToCartesian(start, r)
    const e = polarToCartesian(end, r)
    const largeArc = Math.abs(end - start) > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`
  }

  const needleEnd = polarToCartesian(currentAngle, radius - 18)
  const gradId = `g-${unit.replace(/[^a-z]/gi, "")}`

  // Tick marks and labels
  const numTicks = 9
  const tickValues = Array.from({ length: numTicks }, (_, i) => Math.round((i / (numTicks - 1)) * max))

  return (
    <svg viewBox="0 0 200 155" className="w-full max-w-[200px] mx-auto">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
          {colorStops.map((s, i) => (
            <stop key={i} offset={s.offset} stopColor={s.color} />
          ))}
        </linearGradient>
      </defs>

      {/* Background arc */}
      <path d={describeArc(startAngle, endAngle, radius)} fill="none" stroke="#1a2635" strokeWidth="10" strokeLinecap="round" />

      {/* Value arc */}
      <path d={describeArc(startAngle, currentAngle, radius)} fill="none" stroke={`url(#${gradId})`} strokeWidth="10" strokeLinecap="round" />

      {/* Tick marks */}
      {Array.from({ length: numTicks }, (_, i) => {
        const angle = startAngle + (i / (numTicks - 1)) * totalSweep
        const inner = polarToCartesian(angle, radius + 6)
        const outer = polarToCartesian(angle, radius + 12)
        return (
          <line key={i} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="#3a4a5c" strokeWidth="1" />
        )
      })}

      {/* Tick labels */}
      {[0, Math.round(max * 0.25), Math.round(max * 0.5), Math.round(max * 0.75), max].map((val, i) => {
        const angle = startAngle + (i / 4) * totalSweep
        const pos = polarToCartesian(angle, radius + 22)
        return (
          <text key={i} x={pos.x} y={pos.y} fill="#5a6a7a" fontSize="7" textAnchor="middle" dominantBaseline="middle">
            {val}
          </text>
        )
      })}

      {/* Needle */}
      <line x1={cx} y1={cy} x2={needleEnd.x} y2={needleEnd.y} stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="4" fill="#131d2a" stroke="#d4d4d8" strokeWidth="1.5" />

      {/* Value */}
      <text x={cx} y={cy + 24} fill="#c9d1d9" fontSize="26" fontWeight="bold" textAnchor="middle">
        {value}
      </text>
      <text x={cx} y={cy + 38} fill="#5a6a7a" fontSize="10" textAnchor="middle">
        {unit}
      </text>
    </svg>
  )
}

export default function MachineAnalytics() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <DashboardHeader
        title={
          <span>
            <span className="font-bold">Rotary Machine</span> <span className="font-normal">Analytics</span>
          </span>
        }
      />

      <div className="p-3 sm:p-4 md:p-6 flex flex-col gap-4 md:gap-5">
        {/* Top Row - Gauges + KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {/* Conveyor Speed Gauge */}
          <DashboardCard className="p-3 sm:p-4">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium text-center mb-1">Conveyor Speed</p>
            <div className="h-[120px] sm:h-[140px] flex items-center justify-center">
              <GaugeSVG
                value={45.2}
                max={60}
                unit="m/min"
                colorStops={[
                  { offset: "0%", color: "#22c55e" },
                  { offset: "60%", color: "#22c55e" },
                  { offset: "80%", color: "#eab308" },
                  { offset: "100%", color: "#ef4444" },
                ]}
              />
            </div>
          </DashboardCard>

          {/* Real-time Power Load Gauge */}
          <DashboardCard className="p-3 sm:p-4">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium text-center mb-1">Real-time Power Load</p>
            <div className="h-[120px] sm:h-[140px] flex items-center justify-center">
              <GaugeSVG
                value={428}
                max={600}
                unit="kw"
                colorStops={[
                  { offset: "0%", color: "#22c55e" },
                  { offset: "35%", color: "#eab308" },
                  { offset: "65%", color: "#f97316" },
                  { offset: "100%", color: "#ef4444" },
                ]}
              />
            </div>
          </DashboardCard>

          {/* Hammer Strokes per Minute */}
          <DashboardCard className="p-3 sm:p-4 flex flex-col items-center justify-center text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-2">Hammer Strokes per Minute</p>
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#c9d1d9]">94</p>
            <p className="text-[8px] sm:text-[9px] text-[#4a5568] mt-1.5 uppercase tracking-widest">HAMMER STROKES<br />PER MINUTE</p>
          </DashboardCard>

          {/* Efficiency */}
          <DashboardCard className="p-3 sm:p-4 flex flex-col items-center justify-center text-center">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-2">Efficiency</p>
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#c9d1d9]">87.4</p>
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#eab308]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
              </svg>
            </div>
            <p className="text-[8px] sm:text-[9px] text-[#4a5568] mt-1.5 uppercase tracking-widest">OUTPUT PER KWH</p>
          </DashboardCard>

          {/* Downtime */}
          <DashboardCard className="p-3 sm:p-4 col-span-2 sm:col-span-1">
            <p className="text-[10px] sm:text-xs text-[#6b7b8d] font-medium mb-3">Downtime</p>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <MinusCircle className="w-5 h-5 text-[#22c55e]" />
                <span className="text-base sm:text-lg font-bold text-[#22c55e]">Running</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#5a6a7a]" />
                <span className="text-sm text-[#5a6a7a]">Idle</span>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Middle Row: Speed Variation + Scatter + Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
          {/* Conveyor Speed Variation (small) */}
          <DashboardCard className="lg:col-span-2 p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Conveyor Speed Variation</h3>
            <div className="h-[160px] sm:h-[180px] md:h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={speedSmall} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                  <XAxis dataKey="time" stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} />
                  <YAxis stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} domain={[20, 60]} ticks={[20, 40, 60]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Hammer Strokes vs Power Consumption */}
          <DashboardCard className="lg:col-span-2 p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Hammer Strokes vs Power Consumption</h3>
            <div className="h-[200px] sm:h-[220px] md:h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 5, right: 10, left: -10, bottom: 15 }}>
                  <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name="Power (kW)"
                    stroke="#4a5568"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    domain={[0, 750]}
                    ticks={[0, 200, 400, 600]}
                    label={{ value: "Power Consumption (kW)", position: "bottom", fill: "#4a5568", fontSize: 9, offset: 0 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name="Strokes"
                    stroke="#4a5568"
                    fontSize={9}
                    tickLine={false}
                    axisLine={{ stroke: "#1a2635" }}
                    domain={[0, 130]}
                    ticks={[20, 40, 60, 80, 100, 120]}
                  />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter data={scatterData} fill="#22d3ee" fillOpacity={0.5} r={3} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* Alerts Panel */}
          <DashboardCard className="lg:col-span-1 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9]">Alerts</h3>
              <MoreHorizontal className="w-4 h-4 text-[#4a5568]" />
            </div>

            <div className="flex flex-col gap-4">
              {/* Overload Warning */}
              <div className="flex gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#e8922a] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#e8922a]">Overload Warning</p>
                  <p className="text-[10px] sm:text-xs text-[#5a6a7a] mt-0.5">High power load detected.</p>
                  <p className="text-[10px] sm:text-xs text-[#e8922a] mt-1">14:35</p>
                </div>
                <Settings className="w-3.5 h-3.5 text-[#4a5568] shrink-0" />
              </div>

              {/* Low Speed Alert */}
              <div className="flex gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#4da6e8] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#4da6e8]">Low Speed Alert</p>
                  <p className="text-[10px] sm:text-xs text-[#5a6a7a] mt-0.5">Conveyor speed dropped below 10 m/min.</p>
                  <p className="text-[10px] sm:text-xs text-[#22c55e] mt-1">08:20</p>
                </div>
                <MoreHorizontal className="w-3.5 h-3.5 text-[#4a5568] shrink-0" />
              </div>

              <button className="mt-3 self-end border border-[#22c55e] text-[#22c55e] px-4 py-1.5 rounded text-[10px] sm:text-xs font-semibold hover:bg-[#22c55e]/10 transition-colors uppercase tracking-wider">
                RESET
              </button>
            </div>
          </DashboardCard>
        </div>

        {/* Bottom: Full Width Conveyor Speed */}
        <DashboardCard className="p-3 sm:p-4">
          <h3 className="text-xs sm:text-sm font-semibold text-[#c9d1d9] mb-3">Conveyor Speed Variation</h3>
          <div className="h-[130px] sm:h-[150px] md:h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={speedFull} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="#1a2635" strokeDasharray="none" />
                <XAxis dataKey="time" stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} />
                <YAxis stroke="#4a5568" fontSize={9} tickLine={false} axisLine={{ stroke: "#1a2635" }} domain={[20, 60]} ticks={[20, 40, 60]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}
