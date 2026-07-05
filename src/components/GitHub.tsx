import { useMemo } from 'react'
import contributions from 'virtual:github-contributions'
import StatBox from './StatBox'

export interface QuarterData {
  key: string
  label: string
  count: number
  year: number
  quarter: number
}

export interface YearData {
  year: number
  count: number
}

export interface ContributionData {
  days: any[]
  total: number
  quarters: QuarterData[]
  years: YearData[]
}

export default function GitHub() {
  const data = useMemo(() => contributions as ContributionData, [])
  const quarters = data.quarters
  const years = data.years
  const maxCount = useMemo(() => Math.max(...quarters.map((q) => q.count), 1), [quarters])

  if (quarters.length === 0) {
    return (
      <section id="github">
        <h2>GitHub Activity</h2>
        <p className="writing-empty">Failed to load contributions.</p>
      </section>
    )
  }

  // Chart dimensions — one bar per quarter
  const barWidth = 22
  const barGap = 4
  const labelHeight = 24
  const axisPadding = 4
  const chartWidth = quarters.length * (barWidth + barGap) + barGap
  // Scale height so the tallest bar + its number label always fits
  const maxBarHeight = 120
  const chartHeight = maxBarHeight + 14 // extra room for count label above
  const svgHeight = chartHeight + labelHeight + axisPadding

  // Year separator positions
  const yearBoundaries: { x: number; year: number }[] = []
  let lastYear = -1
  quarters.forEach((q, i) => {
    if (q.year !== lastYear && lastYear !== -1) {
      yearBoundaries.push({ x: i * (barWidth + barGap) + barGap / 2, year: q.year })
    }
    lastYear = q.year
  })

  return (
    <section id="github">
      <h2>GitHub Activity</h2>
      <div className="github-stats">
        <span className="github-stat-total">{data.total.toLocaleString()} contributions</span>
        <span className="map-stat-sep">·</span>
        <span className="github-stat-sub">{years.length} years</span>
        <span className="map-stat-sep">·</span>
        <a href="https://github.com/kermankohli" target="_blank" rel="noopener noreferrer" className="github-link">
          @kermankohli →
        </a>
      </div>

      {/* Year summary boxes */}
      <div className="github-year-grid">
        {years.map((y) => (
          <StatBox
            key={y.year}
            num={y.count.toLocaleString()}
            label={String(y.year)}
            color="#9d4edd"
            borderColor="#2a1a3a"
          />
        ))}
      </div>

      <div className="github-chart-wrapper">
        <svg viewBox={`0 0 ${chartWidth} ${svgHeight}`} className="github-chart">
          {/* Baseline */}
          <line
            x1={0}
            y1={chartHeight + axisPadding}
            x2={chartWidth}
            y2={chartHeight + axisPadding}
            stroke="#222"
            strokeWidth={1}
          />
          {/* Year separator lines */}
          {yearBoundaries.map((b) => (
            <line
              key={`sep-${b.year}`}
              x1={b.x}
              y1={0}
              x2={b.x}
              y2={chartHeight + axisPadding}
              stroke="#1a1a1a"
              strokeWidth={1}
            />
          ))}
          {/* Bars — one per quarter */}
          {quarters.map((q, i) => {
            const x = i * (barWidth + barGap) + barGap
            const barH = Math.max((q.count / maxCount) * maxBarHeight, q.count > 0 ? 3 : 0)
            const barY = chartHeight + axisPadding - barH
            return (
              <g key={q.key}>
                <rect
                  x={x}
                  y={barY}
                  width={barWidth}
                  height={barH}
                  className="github-bar"
                />
                {q.count > 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={barY - 4}
                    textAnchor="middle"
                    className="github-bar-count"
                  >
                    {q.count}
                  </text>
                )}
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + axisPadding + 16}
                  textAnchor="middle"
                  className="github-bar-label"
                >
                  {q.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </section>
  )
}
