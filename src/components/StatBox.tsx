interface StatBoxProps {
  num: string | number
  label: string
  sub?: string
  color?: string
  borderColor?: string
}

export default function StatBox({ num, label, sub, color, borderColor }: StatBoxProps) {
  return (
    <div
      className="stat-box"
      style={borderColor ? { borderColor } : undefined}
    >
      <span className="stat-box-num" style={color ? { color } : undefined}>
        {num}
      </span>
      <span className="stat-box-label">{label}</span>
      {sub && <span className="stat-box-sub">{sub}</span>}
    </div>
  )
}
