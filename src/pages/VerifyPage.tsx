import { useParams } from 'react-router-dom'
import { MOCK_BATCH } from '../lib/mockData'
import BatchTimeline from '../components/BatchTimeline'

function formatAddress(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`
}

function formatEth(wei: string) {
  return `${(Number(wei) / 1e18).toFixed(4)} ETH`
}

export default function VerifyPage() {
  // Dev 3 will replace MOCK_BATCH with useBatch(batchId) after Hour 11
  const { batchId } = useParams<{ batchId: string }>()
  const batch = MOCK_BATCH

  const currentStep = ['Harvested', 'In Transit', 'At Warehouse', 'Out for Delivery', 'Delivered'].indexOf(batch.status)

  return (
    <main style={{ maxWidth: 720, margin: '48px auto', padding: '0 24px' }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ fontSize: 28 }}>🔍</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>Verify Batch</h1>
        </div>
        <p style={{ color: 'var(--color-muted)' }}>
          Batch ID <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>#{batchId}</span> · Real-time on-chain provenance
        </p>
      </div>

      {/* Crop info card */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 4 }}>{batch.cropName}</h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>📍 {batch.location}</p>
          </div>
          <span className={`badge ${currentStep === 4 ? 'badge-green' : currentStep >= 3 ? 'badge-amber' : 'badge-blue'}`}>
            {batch.status}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { label: 'Farmer', value: formatAddress(batch.farmer), icon: '🧑‍🌾' },
            { label: 'Quantity', value: batch.quantity, icon: '⚖️' },
            { label: 'Escrow Value', value: formatEth(batch.price), icon: '💰' },
          ].map(({ label, value, icon }) => (
            <div key={label} style={{ background: 'var(--color-surface-2)', borderRadius: 8, padding: '12px 16px', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginBottom: 4 }}>{icon} {label}</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', wordBreak: 'break-all' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline card */}
      <div className="card">
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 20 }}>Supply Chain Journey</h3>
        <BatchTimeline history={batch.statusHistory} />
      </div>

      {/* On-chain badge */}
      <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.78rem', color: 'var(--color-muted)' }}>
        🔗 Data sourced from Polygon Amoy testnet · Immutable & tamper-proof
      </p>
    </main>
  )
}
