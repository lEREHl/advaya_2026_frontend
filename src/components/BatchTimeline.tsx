import type { StatusUpdate } from '../lib/mockData'

const ALL_STATUSES = ['Harvested', 'In Transit', 'At Warehouse', 'Out for Delivery', 'Delivered']

const STATUS_ICONS: Record<string, string> = {
  'Harvested':        '🌱',
  'In Transit':       '🚛',
  'At Warehouse':     '🏭',
  'Out for Delivery': '📦',
  'Delivered':        '✅',
}

function formatDate(ts: number) {
  return new Date(ts * 1000).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

interface Props {
  history: StatusUpdate[]
}

export default function BatchTimeline({ history }: Props) {
  const completedStatuses = history.map(h => h.status)

  return (
    <div style={{ position: 'relative' }}>
      {ALL_STATUSES.map((step, idx) => {
        const record = history.find(h => h.status === step)
        const isDone    = completedStatuses.includes(step)
        const isCurrent = isDone && (idx === completedStatuses.length - 1)
        const isLast    = idx === ALL_STATUSES.length - 1

        const dotColor = isDone
          ? isCurrent ? '#22c55e' : '#16a34a'
          : 'var(--color-border)'

        return (
          <div key={step} style={{ display: 'flex', gap: 16, position: 'relative' }}>
            {/* Dot + line column */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div style={{
                width: 36, height: 36,
                borderRadius: '50%',
                background: isDone ? `${dotColor}22` : 'var(--color-surface-2)',
                border: `2px solid ${dotColor}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
                transition: 'all 0.3s',
                boxShadow: isCurrent ? `0 0 0 4px ${dotColor}33` : 'none',
              }}>
                {isDone ? STATUS_ICONS[step] : '○'}
              </div>
              {!isLast && (
                <div style={{
                  width: 2,
                  flex: 1,
                  minHeight: 28,
                  background: isDone ? 'linear-gradient(to bottom, #16a34a, var(--color-border))' : 'var(--color-border)',
                  margin: '4px 0',
                }} />
              )}
            </div>

            {/* Content */}
            <div style={{ paddingBottom: isLast ? 0 : 20, paddingTop: 6, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{ fontWeight: 600, fontSize: '0.95rem', color: isDone ? 'var(--color-text)' : 'var(--color-muted)' }}>
                  {step}
                </span>
                {isCurrent && (
                  <span style={{ fontSize: '0.7rem', background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)', padding: '1px 8px', borderRadius: 999, fontWeight: 600 }}>
                    Current
                  </span>
                )}
              </div>
              {record && (
                <div style={{ display: 'flex', gap: 16, fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                  <span>📍 {record.location}</span>
                  <span>🕐 {formatDate(record.timestamp)}</span>
                </div>
              )}
              {!isDone && (
                <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', fontStyle: 'italic' }}>Pending</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
