import { NavLink, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const NAV = [
  {
    to: '/',
    label: 'Dashboard',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    to: '/employees',
    label: 'Employees',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M2 20c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M17 11c1.657 0 3 1.343 3 3 0 1.306-.835 2.418-2 2.83" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M19 20c1.5-.5 3-1.5 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    to: '/attendance',
    label: 'Attendance',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M8 15l2.5 2.5L16 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220,
        minHeight: '100vh',
        background: 'var(--color-surface)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32,
              background: 'var(--color-accent)',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" fill="#0c0e12" strokeWidth="0"/>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-text)', letterSpacing: '-0.02em' }}>HRMS</div>
              <div style={{ fontSize: 10, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', marginTop: -1 }}>LITE v1.0</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '16px 12px', flex: 1 }}>
          <div style={{ fontSize: 10, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', padding: '0 8px', marginBottom: 8 }}>MENU</div>
          {NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 10px',
                borderRadius: 8,
                marginBottom: 2,
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: 500,
                fontFamily: 'var(--font-body)',
                color: isActive ? 'var(--color-accent)' : 'var(--color-text2)',
                background: isActive ? 'var(--color-accent-dim)' : 'transparent',
                border: isActive ? '1px solid rgba(232,255,71,0.15)' : '1px solid transparent',
                transition: 'all 0.15s ease',
              })}
              onMouseEnter={e => {
                if (!e.currentTarget.classList.contains('active')) {
                  e.currentTarget.style.color = 'var(--color-text)'
                  e.currentTarget.style.background = 'var(--color-surface2)'
                }
              }}
              onMouseLeave={e => {
                if (!e.currentTarget.style.border.includes('rgba(232')) {
                  e.currentTarget.style.color = 'var(--color-text2)'
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              {icon}
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 11, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)' }}>
            FastAPI + PostgreSQL
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text3)', marginTop: 2 }}>
            Admin Portal
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft: 220, flex: 1, minHeight: '100vh', padding: '36px 40px' }}>
        <Outlet />
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--color-surface2)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-border2)',
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            borderRadius: 10,
          },
          success: { iconTheme: { primary: 'var(--color-present)', secondary: 'var(--color-surface2)' } },
          error: { iconTheme: { primary: 'var(--color-absent)', secondary: 'var(--color-surface2)' } },
        }}
      />
    </div>
  )
}
