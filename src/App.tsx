import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import FarmerPage    from './pages/FarmerPage.tsx'
import LogisticsPage from './pages/LogisticsPage.tsx'
import VerifyPage    from './pages/VerifyPage.tsx'
import './index.css'

function NavBar() {
  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
    }`

  return (
    <nav style={{
      background: 'rgba(11,15,26,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--color-border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: 64, gap: 8 }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 'auto' }}>
          <span style={{ fontSize: 22 }}>🌾</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)' }}>
            Agri<span style={{ color: 'var(--color-primary)' }}>Chain</span>
          </span>
        </div>
        {/* Links */}
        <NavLink to="/farmer"    className={linkStyle}>Farmer</NavLink>
        <NavLink to="/logistics" className={linkStyle}>Logistics</NavLink>
        <NavLink to="/verify/1"  className={linkStyle}>Verify</NavLink>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/"               element={<Navigate to="/farmer" replace />} />
        <Route path="/farmer"         element={<FarmerPage />} />
        <Route path="/logistics"      element={<LogisticsPage />} />
        <Route path="/verify/:batchId" element={<VerifyPage />} />
      </Routes>
    </BrowserRouter>
  )
}
