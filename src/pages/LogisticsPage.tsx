import { useState } from 'react'
import BatchTimeline from '../components/BatchTimeline'
import { MOCK_BATCH } from '../lib/mockData'

const STATUSES = ['Harvested', 'In Transit', 'At Warehouse', 'Out for Delivery', 'Delivered']

export default function LogisticsPage() {
  const [batchId, setBatchId] = useState('')
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState(STATUSES[1])
  const [location, setLocation] = useState('')
  const [updating, setUpdating] = useState(false)
  const [updated, setUpdated] = useState(false)

  const handleLoad = (e: React.FormEvent) => {
    e.preventDefault()
    if (batchId.trim()) setLoaded(true)
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    setUpdating(true)
    console.log('[mock] updateStatus →', { batchId, status, location })
    setTimeout(() => { setUpdating(false); setUpdated(true) }, 1400)
  }

  return (
    <main style={{ maxWidth: 720, margin: '48px auto', padding: '0 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ fontSize: 28 }}>🚛</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>Logistics Portal</h1>
        </div>
        <p style={{ color: 'var(--color-muted)' }}>Load a batch by ID and update its status on-chain.</p>
      </div>

      {/* Load batch */}
      <form onSubmit={handleLoad} className="card" style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <label htmlFor="batch-id-input" className="label">Batch ID</label>
          <input
            id="batch-id-input"
            className="input-field"
            placeholder="Enter batch ID or scan QR"
            value={batchId}
            onChange={e => { setBatchId(e.target.value); setLoaded(false); setUpdated(false) }}
            required
          />
        </div>
        {/* QR Scanner placeholder — Dev 3 replaces this */}
        <div style={{ padding: '10px 14px', background: 'var(--color-surface-2)', border: '1px dashed var(--color-border)', borderRadius: 8, color: 'var(--color-muted)', fontSize: '0.8rem', whiteSpace: 'nowrap', cursor: 'not-allowed' }}>
          📷 Scan QR <span style={{ fontSize: '0.65rem' }}>(Dev 3)</span>
        </div>
        <button id="load-batch-btn" type="submit" className="btn-secondary" style={{ whiteSpace: 'nowrap' }}>Load Batch</button>
      </form>

      {loaded && (
        <>
          {/* Batch summary */}
          <div className="card" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>{MOCK_BATCH.cropName}</h2>
                <p style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>Batch #{batchId} · {MOCK_BATCH.quantity} · {MOCK_BATCH.location}</p>
              </div>
              <span className="badge badge-amber">{MOCK_BATCH.status}</span>
            </div>
            <BatchTimeline history={MOCK_BATCH.statusHistory} />
          </div>

          {/* Update status */}
          {!updated ? (
            <form onSubmit={handleUpdate} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>Update Status</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label htmlFor="status-select" className="label">New Status</label>
                  <select id="status-select" className="input-field" value={status} onChange={e => setStatus(e.target.value)} style={{ cursor: 'pointer' }}>
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="location-input" className="label">Current Location</label>
                  <input id="location-input" className="input-field" placeholder="e.g. Mysore Hub" value={location} onChange={e => setLocation(e.target.value)} required />
                </div>
              </div>

              <button id="update-status-btn" type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: 14 }} disabled={updating}>
                {updating ? (
                  <><span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid #0b0f1a', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Updating…</>
                ) : '📡 Update Status On-Chain'}
              </button>
            </form>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: 32 }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 6 }}>Status Updated!</h3>
              <p style={{ color: 'var(--color-muted)', marginBottom: 20, fontSize: '0.9rem' }}>
                "{status}" at {location} recorded on-chain.
              </p>
              <button className="btn-secondary" onClick={() => { setUpdated(false); setLoaded(false); setBatchId('') }} style={{ justifyContent: 'center' }}>
                Update Another Batch
              </button>
            </div>
          )}
        </>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </main>
  )
}
