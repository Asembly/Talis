import { clampPercent } from '../lib/format'
import { LEVEL_RING } from '../config/ui'

export default function LevelRing({
  level = 1,
  percent = 0,
  size = LEVEL_RING.default.size,
  stroke = LEVEL_RING.default.stroke,
  track = 'var(--c-line)',
  fill = 'var(--c-accent)',
  ink = 'var(--c-ink)',
  muted = 'var(--c-muted)',
  showPercent = true,
}) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = clampPercent(percent)
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={fill}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 640ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-85 font-semibold uppercase tracking-[0.18em]"
          style={{ color: muted }}
        >
          Уровень
        </span>
        <span
          className="display text-320 font-bold leading-none"
          style={{ color: ink }}
        >
          {level}
        </span>
        {showPercent ? (
          <span className="mt-1 text-100 font-medium" style={{ color: muted }}>
            {Math.round(progress)}%
          </span>
        ) : null}
      </div>
    </div>
  )
}
