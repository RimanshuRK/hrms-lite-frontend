// ─── Reusable UI Components ───────────────────────────────────────────

export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
      <div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28,
          color: 'var(--color-text)', letterSpacing: '-0.03em', lineHeight: 1.1,
        }}>{title}</h1>
        {subtitle && (
          <p style={{ color: 'var(--color-text2)', fontSize: 14, marginTop: 6 }}>{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 14,
      ...style,
    }}>
      {children}
    </div>
  )
}

export function Button({ children, onClick, variant = 'primary', size = 'md', disabled = false, style = {} }) {
  const sizes = { sm: { padding: '6px 14px', fontSize: 13 }, md: { padding: '9px 18px', fontSize: 14 }, lg: { padding: '12px 24px', fontSize: 15 } }
  const variants = {
    primary: {
      background: 'var(--color-accent)', color: '#0c0e12',
      border: 'none', fontWeight: 600,
    },
    secondary: {
      background: 'var(--color-surface2)', color: 'var(--color-text)',
      border: '1px solid var(--color-border2)', fontWeight: 500,
    },
    danger: {
      background: 'var(--color-absent-dim)', color: 'var(--color-absent)',
      border: '1px solid rgba(255,90,90,0.25)', fontWeight: 500,
    },
    ghost: {
      background: 'transparent', color: 'var(--color-text2)',
      border: '1px solid transparent', fontWeight: 500,
    },
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        borderRadius: 9, cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'var(--font-body)',
        transition: 'all 0.15s ease',
        opacity: disabled ? 0.5 : 1,
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </button>
  )
}

export function Badge({ children, variant = 'default' }) {
  const variants = {
    default: { background: 'var(--color-surface2)', color: 'var(--color-text2)', border: '1px solid var(--color-border2)' },
    present: { background: 'var(--color-present-dim)', color: 'var(--color-present)', border: '1px solid rgba(34,214,150,0.2)' },
    absent: { background: 'var(--color-absent-dim)', color: 'var(--color-absent)', border: '1px solid rgba(255,90,90,0.2)' },
    accent: { background: 'var(--color-accent-dim)', color: 'var(--color-accent)', border: '1px solid rgba(232,255,71,0.2)' },
    blue: { background: 'rgba(74,158,255,0.12)', color: 'var(--color-blue)', border: '1px solid rgba(74,158,255,0.2)' },
  }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500,
      fontFamily: 'var(--font-body)',
      ...variants[variant],
    }}>
      {variant === 'present' && <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--color-present)', display: 'inline-block' }} />}
      {variant === 'absent' && <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--color-absent)', display: 'inline-block' }} />}
      {children}
    </span>
  )
}

export function Input({ label, error, style = {}, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text2)', letterSpacing: '0.03em' }}>{label}</label>
      )}
      <input
        {...props}
        style={{
          background: 'var(--color-surface2)', border: `1px solid ${error ? 'var(--color-absent)' : 'var(--color-border2)'}`,
          borderRadius: 9, padding: '9px 13px', fontSize: 14,
          color: 'var(--color-text)', fontFamily: 'var(--font-body)',
          outline: 'none', transition: 'border-color 0.15s ease',
          width: '100%',
          ...style,
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--color-accent)' }}
        onBlur={e => { e.target.style.borderColor = error ? 'var(--color-absent)' : 'var(--color-border2)' }}
      />
      {error && <span style={{ fontSize: 12, color: 'var(--color-absent)' }}>{error}</span>}
    </div>
  )
}

export function Select({ label, error, children, style = {}, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text2)', letterSpacing: '0.03em' }}>{label}</label>
      )}
      <select
        {...props}
        style={{
          background: 'var(--color-surface2)', border: `1px solid ${error ? 'var(--color-absent)' : 'var(--color-border2)'}`,
          borderRadius: 9, padding: '9px 13px', fontSize: 14,
          color: props.value ? 'var(--color-text)' : 'var(--color-text3)',
          fontFamily: 'var(--font-body)', outline: 'none',
          transition: 'border-color 0.15s ease', width: '100%', cursor: 'pointer',
          ...style,
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--color-accent)' }}
        onBlur={e => { e.target.style.borderColor = error ? 'var(--color-absent)' : 'var(--color-border2)' }}
      >
        {children}
      </select>
      {error && <span style={{ fontSize: 12, color: 'var(--color-absent)' }}>{error}</span>}
    </div>
  )
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, backdropFilter: 'blur(4px)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      className="animate-fade-in"
    >
      <div
        className="animate-fade-up"
        style={{
          background: 'var(--color-surface)', border: '1px solid var(--color-border2)',
          borderRadius: 16, width: '100%', maxWidth: 460,
          padding: 28, boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--color-text)', letterSpacing: '-0.02em' }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--color-text3)', cursor: 'pointer', fontSize: 20, lineHeight: 1, padding: 4, borderRadius: 6 }}
          >×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div style={{ textAlign: 'center', padding: '56px 24px' }}>
      <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.3 }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--color-text2)', marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 14, color: 'var(--color-text3)', marginBottom: action ? 20 : 0 }}>{description}</div>
      {action}
    </div>
  )
}

export function StatCard({ label, value, sub, icon, accent = false }) {
  return (
    <Card style={{ padding: '22px 24px', position: 'relative', overflow: 'hidden' }}>
      {accent && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: 'linear-gradient(90deg, var(--color-accent), transparent)',
        }} />
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', marginBottom: 10 }}>
            {label.toUpperCase()}
          </div>
          <div style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 34,
            color: accent ? 'var(--color-accent)' : 'var(--color-text)', letterSpacing: '-0.04em', lineHeight: 1,
          }}>
            {value}
          </div>
          {sub && <div style={{ fontSize: 12, color: 'var(--color-text3)', marginTop: 6 }}>{sub}</div>}
        </div>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: accent ? 'var(--color-accent-dim)' : 'var(--color-surface2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: accent ? 'var(--color-accent)' : 'var(--color-text3)', fontSize: 18,
        }}>
          {icon}
        </div>
      </div>
    </Card>
  )
}

export function Avatar({ name, size = 36 }) {
  const colors = ['#4a9eff','#a78bfa','#22d696','#e8ff47','#ff7c47','#ff5a9d']
  const idx = name ? name.charCodeAt(0) % colors.length : 0
  const initials = name ? name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() : '?'
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 4,
      background: colors[idx] + '22', border: `1px solid ${colors[idx]}44`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.33, fontWeight: 600, color: colors[idx],
      fontFamily: 'var(--font-display)', flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

export function SkeletonRow({ cols = 4 }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: '14px 16px' }}>
          <div className="skeleton" style={{ height: 14, width: i === 0 ? 140 : 80 + (i * 20) }} />
        </td>
      ))}
    </tr>
  )
}

export function Table({ headers, children, loading, emptyState }) {
  return (
    <div style={{ overflow: 'hidden', borderRadius: 12, border: '1px solid var(--color-border)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
            {headers.map(h => (
              <th key={h} style={{
                padding: '12px 16px', textAlign: 'left', fontSize: 11,
                color: 'var(--color-text3)', fontFamily: 'var(--font-mono)',
                letterSpacing: '0.08em', fontWeight: 500,
                background: 'var(--color-surface)',
              }}>
                {h.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} cols={headers.length} />)
            : children
          }
        </tbody>
      </table>
      {!loading && !children?.length && emptyState}
    </div>
  )
}
