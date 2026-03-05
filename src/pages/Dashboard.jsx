import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getEmployees, getTodaySummary } from '../api'
import { PageHeader, StatCard, Card, Badge, Avatar, Button } from '../components/UI'

export default function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getEmployees(), getTodaySummary()])
      .then(([empRes, sumRes]) => {
        setEmployees(empRes.data)
        setSummary(sumRes.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const departments = [...new Set(employees.map(e => e.department))]
  const deptCounts = departments.reduce((acc, d) => {
    acc[d] = employees.filter(e => e.department === d).length
    return acc
  }, {})

  const attendanceRate = employees.length > 0
    ? Math.round(((summary?.total_present || 0) / employees.length) * 100)
    : 0

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back — ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`}
        action={
          <Link to="/employees">
            <Button variant="primary">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Add Employee
            </Button>
          </Link>
        }
      />

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        <div className="animate-fade-up delay-1">
          <StatCard
            label="Total Employees"
            value={loading ? '—' : employees.length}
            sub="Registered in system"
            icon="👥"
            accent={false}
          />
        </div>
        <div className="animate-fade-up delay-2">
          <StatCard
            label="Present Today"
            value={loading ? '—' : summary?.total_present ?? 0}
            sub={`of ${employees.length} employees`}
            icon="✅"
            accent={true}
          />
        </div>
        <div className="animate-fade-up delay-3">
          <StatCard
            label="Departments"
            value={loading ? '—' : departments.length}
            sub="Active teams"
            icon="🏢"
          />
        </div>
        <div className="animate-fade-up delay-4">
          <StatCard
            label="Attendance Rate"
            value={loading ? '—' : `${attendanceRate}%`}
            sub="Today's rate"
            icon="📊"
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* Recent Employees */}
        <div className="animate-fade-up delay-2">
          <Card>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--color-text)' }}>Recent Employees</div>
                <div style={{ fontSize: 12, color: 'var(--color-text3)', marginTop: 2 }}>Latest additions</div>
              </div>
              <Link to="/employees" style={{ textDecoration: 'none' }}>
                <Button variant="ghost" size="sm" style={{ fontSize: 12 }}>View all →</Button>
              </Link>
            </div>
            <div style={{ padding: '8px 0' }}>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 24px' }}>
                    <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 9 }} />
                    <div style={{ flex: 1 }}>
                      <div className="skeleton" style={{ height: 12, width: 140, marginBottom: 6 }} />
                      <div className="skeleton" style={{ height: 10, width: 90 }} />
                    </div>
                  </div>
                ))
              ) : employees.length === 0 ? (
                <div style={{ padding: '32px 24px', textAlign: 'center', color: 'var(--color-text3)', fontSize: 14 }}>
                  No employees yet. <Link to="/employees" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Add the first one →</Link>
                </div>
              ) : (
                employees.slice(-5).reverse().map((emp, i) => (
                  <div
                    key={emp.id}
                    className="animate-slide-in"
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 24px',
                      borderBottom: i < Math.min(employees.length, 5) - 1 ? '1px solid var(--color-border)' : 'none',
                      animationDelay: `${i * 0.05}s`, opacity: 0,
                    }}
                  >
                    <Avatar name={emp.full_name} size={36} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 500, fontSize: 14, color: 'var(--color-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.full_name}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)' }}>{emp.employee_id}</div>
                    </div>
                    <Badge variant="blue">{emp.department}</Badge>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Attendance bar */}
          <div className="animate-fade-up delay-3">
            <Card style={{ padding: 22 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--color-text)', marginBottom: 14 }}>
                Today's Attendance
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: 'var(--color-text3)' }}>
                  {summary?.date || new Date().toISOString().split('T')[0]}
                </span>
                <span style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  {summary?.total_present ?? 0} / {employees.length}
                </span>
              </div>
              <div style={{ height: 8, background: 'var(--color-surface2)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${attendanceRate}%`,
                  background: `linear-gradient(90deg, var(--color-present), var(--color-accent))`,
                  borderRadius: 4,
                  transition: 'width 0.8s ease',
                }} />
              </div>
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 12, color: 'var(--color-text3)' }}>
                  Absent: <span style={{ color: 'var(--color-absent)' }}>{employees.length - (summary?.total_present ?? 0)}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: attendanceRate >= 80 ? 'var(--color-present)' : attendanceRate >= 50 ? 'var(--color-accent)' : 'var(--color-absent)' }}>
                  {attendanceRate}%
                </div>
              </div>
            </Card>
          </div>

          {/* Departments */}
          <div className="animate-fade-up delay-4">
            <Card style={{ padding: 22 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--color-text)', marginBottom: 14 }}>
                Departments
              </div>
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 32, borderRadius: 8, marginBottom: 8 }} />
                ))
              ) : departments.length === 0 ? (
                <div style={{ fontSize: 13, color: 'var(--color-text3)', textAlign: 'center', padding: '16px 0' }}>No departments yet</div>
              ) : (
                departments.map(dept => (
                  <div key={dept} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '8px 12px', background: 'var(--color-surface2)',
                    borderRadius: 8, marginBottom: 6,
                    border: '1px solid var(--color-border)',
                  }}>
                    <span style={{ fontSize: 13, color: 'var(--color-text)', fontWeight: 500 }}>{dept}</span>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 12,
                      color: 'var(--color-accent)', fontWeight: 600,
                    }}>{deptCounts[dept]}</span>
                  </div>
                ))
              )}
              <Link to="/employees" style={{ textDecoration: 'none' }}>
                <Button variant="secondary" size="sm" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
                  Manage Employees
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
