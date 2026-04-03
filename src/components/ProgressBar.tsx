import './ProgressBar.css'

type Props = {
  learned: number
  total: number
  dueToday: number
}

export function ProgressBar({ learned, total, dueToday }: Props) {
  const pct = total > 0 ? Math.round((learned / total) * 100) : 0
  return (
    <div className="progress-bar">
      <div className="progress-row">
        <span className="progress-label">Learned</span>
        <span className="progress-value">{learned} / {total}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      {dueToday > 0 && (
        <p className="due-today">
          {dueToday} card{dueToday !== 1 ? 's' : ''} due for review today
        </p>
      )}
    </div>
  )
}
