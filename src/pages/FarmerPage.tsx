import { useState } from 'react'


type FormData = {
  cropName: string
  quantity: string
  location: string
  price: string
}

export default function FarmerPage() {
  const [form, setForm] = useState<FormData>({ cropName: '', quantity: '', location: '', price: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const fakeBatchId = 42

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1500)
  }

  if (submitted) {
    return (
      <main style={{ maxWidth: 560, margin: '60px auto', padding: '0 24px' }}>
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 8 }}>Batch Registered!</h2>
          <p style={{ color: 'var(--color-muted)', marginBottom: 24 }}>Your crop batch is now on-chain with escrow payment locked.</p>

          <div style={{ background: 'var(--color-surface-2)', borderRadius: 10, padding: '16px 24px', marginBottom: 24, border: '1px solid var(--color-border)' }}>
            <span className="label">Batch ID</span>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              #{fakeBatchId}
            </div>
          </div>

          {/* QR Placeholder — Dev 3 will replace with QRGenerator */}
          <div style={{ width: 160, height: 160, margin: '0 auto 24px', background: 'var(--color-surface-2)', border: '2px dashed var(--color-border)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-muted)', fontSize: '0.8rem' }}>
            QR Code<br /><span style={{ fontSize: '0.7rem' }}>(Dev 3)</span>
          </div>

          <button className="btn-secondary" onClick={() => setSubmitted(false)} style={{ width: '100%', justifyContent: 'center' }}>
            Register Another Batch
          </button>
        </div>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 600, margin: '48px auto', padding: '0 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ fontSize: 28 }}>🧑‍🌾</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>Farmer Portal</h1>
        </div>
        <p style={{ color: 'var(--color-muted)' }}>Register your crop batch and lock escrow payment on the blockchain.</p>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <label htmlFor="cropName" className="label">Crop Name</label>
          <input id="cropName" name="cropName" className="input-field" placeholder="e.g. Organic Coffee" value={form.cropName} onChange={handleChange} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label htmlFor="quantity" className="label">Quantity</label>
            <input id="quantity" name="quantity" className="input-field" placeholder="e.g. 500 kg" value={form.quantity} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="price" className="label">Price (ETH)</label>
            <input id="price" name="price" type="number" step="0.001" className="input-field" placeholder="e.g. 1.0" value={form.price} onChange={handleChange} required />
          </div>
        </div>

        <div>
          <label htmlFor="location" className="label">Farm Location</label>
          <input id="location" name="location" className="input-field" placeholder="e.g. Coorg, Karnataka" value={form.location} onChange={handleChange} required />
        </div>

        {/* Escrow note */}
        <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: 8, padding: '12px 16px', fontSize: '0.85rem', color: '#93c5fd' }}>
          💡 Payment will be held in escrow and released to you upon delivery confirmation.
        </div>

        <button id="register-batch-btn" type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '14px', fontSize: '1rem' }} disabled={loading}>
          {loading ? (
            <><span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid #0b0f1a', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />Registering…</>
          ) : '🔒 Register Batch & Escrow Payment'}
        </button>
      </form>

      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </main>
  )
}
