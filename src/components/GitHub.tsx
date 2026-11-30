import { useMemo, useRef, useState } from 'react'
import contributions from 'virtual:github-contributions'
import StatBox from './StatBox'
import SectionHeader from './SectionHeader'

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

interface Day {
  date: string
  level: number
  count: number
}

// ── Chart geometry ──
// Sized to fill the main content column (~1104px inside the 1200px max-width).
const PLOT_LEFT = 44
const PLOT_RIGHT = 12
const PLOT_TOP = 14
const PLOT_BOTTOM = 26 // room for year labels
const PLOT_H = 300

const ACCENT = '#9d4edd'

function niceCeil(v: number) {
  if (v <= 0) return 1
  const pow = Math.pow(10, Math.floor(Math.log10(v)))
  // Finer ladder so the ceiling hugs the actual peak instead of overshooting it
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    if (m * pow >= v) return m * pow
  }
  return 10 * pow
}

/** Aggregate days into a monthly time series (for stats + peak finding). */
function buildMonthlySeries(days: Day[]) {
  const buckets = new Map<string, { year: number; month: number; count: number }>()
  for (const d of days) {
    const key = d.date.slice(0, 7)
    if (!buckets.has(key)) {
      buckets.set(key, { year: Number(d.date.slice(0, 4)), month: Number(d.date.slice(5, 7)) - 1, count: 0 })
    }
    buckets.get(key)!.count += d.count
  }

  return [...buckets.values()]
    .sort((a, b) => a.year - b.year || a.month - b.month)
    .map((b) => ({
      t: b.year + b.month / 12,
      year: b.year,
      month: b.month,
      count: b.count,
    }))
}

/** Aggregate the monthly series into quarterly buckets — fewer, smoother points. */
function toQuarterly(series: { t: number; year: number; month: number; count: number }[]) {
  const buckets = new Map<number, { year: number; quarter: number; count: number }>()
  for (const p of series) {
    const q = Math.floor(p.month / 3)
    const key = p.year * 4 + q
    if (!buckets.has(key)) buckets.set(key, { year: p.year, quarter: q, count: 0 })
    buckets.get(key)!.count += p.count
  }
  return [...buckets.values()]
    .sort((a, b) => a.year - b.year || a.quarter - b.quarter)
    .map((b) => ({ t: b.year + b.quarter / 4, year: b.year, quarter: b.quarter, count: b.count }))
}

/** Catmull-Rom → cubic bezier path through the points, for a smooth curve. */
function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return ''
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(i + 2, pts.length - 1)]
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`
  }
  return d
}

export default function GitHub() {
  const data = useMemo(() => contributions as ContributionData, [])
  const monthly = useMemo(() => buildMonthlySeries(data.days), [data.days])
  const series = useMemo(() => toQuarterly(monthly), [monthly])
  const [hovered, setHovered] = useState<number | null>(null)
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const yearTotals = useMemo(() => {
    const m = new Map<number, number>()
    for (const p of series) m.set(p.year, (m.get(p.year) ?? 0) + p.count)
    return [...m.entries()].sort((a, b) => a[0] - b[0])
  }, [series])

  if (series.length === 0) {
    return (
      <section id="github">
        <SectionHeader title="GitHub Activity" sectionId="github" />
        <p className="writing-empty">Failed to load contributions.</p>
      </section>
    )
  }

  const first = series[0]
  const last = series[series.length - 1]
  const t0 = Math.floor(first.year)
  const t1 = last.year + 3 / 4
  const maxCount = Math.max(...series.map((p) => p.count))
  // Small headroom above the peak so the dot/mark doesn't clip the top edge
  const yMax = niceCeil(maxCount * 1.05)

  const width = 1104
  const plotW = width - PLOT_LEFT - PLOT_RIGHT
  const height = PLOT_TOP + PLOT_H + PLOT_BOTTOM

  const x = (t: number) => PLOT_LEFT + ((t - t0) / (t1 - t0)) * plotW
  const y = (c: number) => PLOT_TOP + PLOT_H - (c / yMax) * PLOT_H

  // Smooth curve through quarterly points + area fill down to the baseline
  const pts = series.map((p) => ({ x: x(p.t), y: y(p.count) }))
  const linePath = smoothPath(pts)
  const areaPath = `${linePath} L${x(last.t).toFixed(1)},${(PLOT_TOP + PLOT_H).toFixed(1)} L${x(first.t).toFixed(1)},${(PLOT_TOP + PLOT_H).toFixed(1)} Z`

  const yTicks = 5
  const gridYears = Array.from({ length: last.year - first.year + 1 }, (_, i) => first.year + i)

  // ── Hover tooltip state (tracks the cursor) ──
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const peakMonth = monthly.reduce((best, p) => (p.count > best.count ? p : best), monthly[0])
  const hp = hovered !== null ? series[hovered] : null

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    // Account for the svg being scaled down responsively (max-width: 100%).
    const mx = (e.clientX - rect.left) * (width / rect.width)
    const my = (e.clientY - rect.top) * (height / rect.height)
    setMouse({ x: mx, y: my })
    // Nearest quarter by x-position
    const t = t0 + ((mx - PLOT_LEFT) / plotW) * (t1 - t0)
    const idx = series.reduce((nearest, p, i) =>
      Math.abs(p.t - t) < Math.abs(series[nearest].t - t) ? i : nearest, 0)
    setHovered(idx)
  }

  const handleMouseLeave = () => {
    setHovered(null)
    setMouse(null)
  }

  const tipW = 150
  const tipH = 46
  const tipPad = 14
  // Float the tooltip near the cursor, flipping sides near the right edge.
  const tipX = mouse
    ? mouse.x + tipPad + tipW > width - PLOT_RIGHT
      ? mouse.x - tipW - tipPad
      : mouse.x + tipPad
    : 0
  const tipY = mouse
    ? Math.min(Math.max(mouse.y - tipH / 2, PLOT_TOP + 2), PLOT_TOP + PLOT_H - tipH - 2)
    : 0

  return (
    <section id="github">
      <SectionHeader title="GitHub Activity" sectionId="github" />
      <div className="github-stats">
        <span className="github-stat-total">{data.total.toLocaleString()} contributions</span>
        <span className="map-stat-sep">·</span>
        <span className="github-stat-sub">{first.year}–{last.year}</span>
        <span className="map-stat-sep">·</span>
        <a href="https://github.com/kermankohli" target="_blank" rel="noopener noreferrer" className="github-link">
          @kermankohli →
        </a>
      </div>

      <div className="github-year-grid">
        <StatBox num={data.total.toLocaleString()} label="TOTAL" sub="all-time contributions" color={ACCENT} borderColor="#2a1a3a" />
        <StatBox
          num={Math.round(data.total / yearTotals.length).toLocaleString()}
          label="AVG / YEAR"
          sub={`${yearTotals.length} years of data`}
          color={ACCENT}
          borderColor="#2a1a3a"
        />
        <StatBox
          num={yearTotals[yearTotals.length - 1][1].toLocaleString()}
          label={String(yearTotals[yearTotals.length - 1][0])}
          sub="contributions this year"
          color={ACCENT}
          borderColor="#2a1a3a"
        />
        <StatBox
          num={peakMonth.count.toLocaleString()}
          label="PEAK MONTH"
          sub={peakMonth.count ? `${monthNames[peakMonth.month]} ${peakMonth.year}` : '—'}
          color={ACCENT}
          borderColor="#2a1a3a"
        />
      </div>

      <div className="github-heatmap">
        <svg
          ref={svgRef}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="github-heatmap-svg"
          role="img"
          aria-label="Commit history over time"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            <linearGradient id="gh-area-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ACCENT} stopOpacity={0.35} />
              <stop offset="100%" stopColor={ACCENT} stopOpacity={0.02} />
            </linearGradient>
          </defs>

          {/* Y-axis labels — flush against the left edge of the box */}
          {Array.from({ length: yTicks + 1 }, (_, i) => {
            const v = Math.round((yMax / yTicks) * i)
            return (
              <g key={`gy-${i}`}>
                <line x1={PLOT_LEFT} x2={width - PLOT_RIGHT} y1={y(v)} y2={y(v)} stroke="#1a1a1a" strokeWidth={1} />
                <text x={0} y={y(v) + 3} className="gh-axis-label">
                  {v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : v}
                </text>
              </g>
            )
          })}

          {/* Vertical year gridlines + labels */}
          {gridYears.map((yr) => (
            <g key={`gx-${yr}`}>
              <line x1={x(yr)} x2={x(yr)} y1={PLOT_TOP} y2={PLOT_TOP + PLOT_H} stroke="#141414" strokeWidth={1} />
              <text x={x(yr) + 4} y={PLOT_TOP + PLOT_H + 16} className="gh-axis-label">
                {yr}
              </text>
            </g>
          ))}

          {/* Area + line */}
          <path d={areaPath} fill="url(#gh-area-fill)" />
          <path d={linePath} fill="none" stroke={ACCENT} strokeWidth={1.5} strokeLinejoin="round" />

          {/* Hover crosshair + emphasized dot */}
          {hp && (
            <g className="gh-hover-group" pointerEvents="none">
              <line x1={x(hp.t)} x2={x(hp.t)} y1={PLOT_TOP} y2={PLOT_TOP + PLOT_H} className="gh-crosshair" />
              <circle cx={x(hp.t)} cy={y(hp.count)} r={4.5} fill={ACCENT} stroke="#0a0a0a" strokeWidth={2} />
            </g>
          )}

          {/* Tooltip — floats near the cursor */}
          {hp && mouse && (
            <g className="gh-hover-group" pointerEvents="none">
              <rect x={tipX} y={tipY} width={tipW} height={tipH} rx={5} className="gh-tooltip-box" />
              <text x={tipX + tipW / 2} y={tipY + 18} textAnchor="middle" className="gh-tooltip-value">
                {hp.count.toLocaleString()} contribution{hp.count === 1 ? '' : 's'}
              </text>
              <text x={tipX + tipW / 2} y={tipY + 34} textAnchor="middle" className="gh-tooltip-date">
                Q{hp.quarter + 1} {hp.year}
              </text>
            </g>
          )}
        </svg>
      </div>
    </section>
  )
}
