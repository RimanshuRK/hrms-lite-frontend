import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { getEmployees, getAttendance, markAttendance } from '../api'
import { PageHeader, Card, Button, Badge, Avatar, Modal, Select, EmptyState } from '../components/UI'

export default function Attendance() {
  const [employees, setEmployees] = useState([])
  const [selected, setSelected] = useState(null)
  const [records, setRecords] = useState([])
  const [loadingEmp, setLoadingEmp] = useState(true)
  const [loadingRec, setLoadingRec] = useState(false)
  const [showMark, setShowMark] = useState(false)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [dateFilter, setDateFilter] = useState('')

  const [form, setForm] = useState({
    employee_id: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
  })

  useEffect(() => {
    getEmployees()
      .then(r => setEmployees(r.data))
      .catch(() => toast.error('Failed to load employees'))
      .finally(() => setLoadingEmp(false))
  }, [])

  const loadAttendance = (emp) => {
    setSelected(emp)
    setLoadingRec(true)
    getAttendance(emp.id)
      .then(r => setRecords(r.data))
      .catch(() => toast.error('Failed to load attendance'))
      .finally(() => setLoadingRec(false))
  }

  const handleMark = async () => {
    if (!form.employee_id || !form.date || !form.status) {
      toast.error('Please fill all fields')
      return
    }
    setSaving(true)
    try {
      await markAttendance({
        employee_id: parseInt(form.employee_id),
        date: form.date,
        status: form.status,
      })
      toast.success('Attendance marked successfully')
      setShowMark(false)
      if (selected && selected.id === parseInt(form.employee_id)) {
        loadAttendance(selected)
      }
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to mark attendance'
      toast.error(msg)
    } finally {
      setSaving(false)
    }
  }

  const filteredRecords = records.filter(r => {
    if (!dateFilter) return true
    return r.date === dateFilter
  })

  const presentCount = records.filter(r => r.status === 'Present').length
  const absentCount = records.filter(r => r.status === 'Absent').length

  const filteredEmployees = employees.filter(e => {
    const q = search.toLowerCase()
    return !q || e.full_name.toLowerCase().includes(q) || e.employee_id.toLowerCase().includes(q)
  })

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Attendance"
        subtitle="Track and manage employee attendance records"
        action={
          <Button
            onClick={() => {
              setShowMark(true)
              setForm({
                employee_id: selected ? String(selected.id) : '',
                date: new Date().toISOString().split('T')[0],
                status: 'Present',
              })
            }}
            variant="primary"
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Mark Attendance
          </Button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20 }}>
        {/* Employee Sidebar */}
        <Card style={{ height: 'fit-content', maxHeight: 'calc(100vh - 160px)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--color-border)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--color-text)', marginBottom: 10 }}>
              Select Employee
            </div>
            <div style={{ position: 'relative' }}>
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text3)' }}>
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search…"
                style={{
                  width: '100%', background: 'var(--color-surface2)',
                  border: '1px solid var(--color-border)', borderRadius: 8,
                  padding: '7px 10px 7px 30px', fontSize: 13,
                  color: 'var(--color-text)', fontFamily: 'var(--font-body)', outline: 'none',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {loadingEmp ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px' }}>
                  <div className="skeleton" style={{ width: 34, height: 34, borderRadius: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton" style={{ height: 12, width: 100, marginBottom: 5 }} />
                    <div className="skeleton" style={{ height: 10, width: 60 }} />
                  </div>
                </div>
              ))
            ) : filteredEmployees.length === 0 ? (
              <div style={{ padding: 20, textAlign: 'center', fontSize: 13, color: 'var(--color-text3)' }}>No employees found</div>
            ) : (
              filteredEmployees.map(emp => (
                <div
                  key={emp.id}
                  onClick={() => loadAttendance(emp)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 14px', cursor: 'pointer',
                    background: selected?.id === emp.id ? 'var(--color-accent-dim)' : 'transparent',
                    borderLeft: selected?.id === emp.id ? '2px solid var(--color-accent)' : '2px solid transparent',
                    borderBottom: '1px solid var(--color-border)',
                    transition: 'all 0.1s ease',
                  }}
                  onMouseEnter={e => { if (selected?.id !== emp.id) e.currentTarget.style.background = 'var(--color-surface2)' }}
                  onMouseLeave={e => { if (selected?.id !== emp.id) e.currentTarget.style.background = 'transparent' }}
                >
                  <Avatar name={emp.full_name} size={34} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: 13, fontWeight: 500,
                      color: selected?.id === emp.id ? 'var(--color-accent)' : 'var(--color-text)',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>{emp.full_name}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)' }}>{emp.employee_id}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Attendance Records */}
        <div>
          {!selected ? (
            <Card>
              <EmptyState
                icon="📅"
                title="Select an employee"
                description="Choose an employee from the sidebar to view their attendance records"
              />
            </Card>
          ) : (
            <div className="animate-fade-in">
              {/* Employee header */}
              <Card style={{ padding: '18px 22px', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <Avatar name={selected.full_name} size={44} />
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--color-text)' }}>
                        {selected.full_name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--color-text3)', marginTop: 2 }}>
                        <span style={{ fontFamily: 'var(--font-mono)' }}>{selected.employee_id}</span>
                        {' · '}
                        <span>{selected.department}</span>
                        {' · '}
                        <span>{selected.email}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Badge variant="present">{presentCount} Present</Badge>
                        <Badge variant="absent">{absentCount} Absent</Badge>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--color-text3)', marginTop: 4, textAlign: 'right' }}>
                        {records.length} total records
                      </div>
                    </div>
                    <Button
                      onClick={() => {
                        setShowMark(true)
                        setForm(f => ({ ...f, employee_id: String(selected.id), date: new Date().toISOString().split('T')[0] }))
                      }}
                      variant="primary"
                      size="sm"
                    >
                      + Mark
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Filter */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={e => setDateFilter(e.target.value)}
                  style={{
                    background: 'var(--color-surface)', border: '1px solid var(--color-border)',
                    borderRadius: 9, padding: '7px 12px', fontSize: 13,
                    color: dateFilter ? 'var(--color-text)' : 'var(--color-text3)',
                    fontFamily: 'var(--font-mono)', outline: 'none', cursor: 'pointer',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
                />
                {dateFilter && (
                  <button
                    onClick={() => setDateFilter('')}
                    style={{ background: 'none', border: 'none', color: 'var(--color-text3)', cursor: 'pointer', marginLeft: 8, fontSize: 13 }}
                  >
                    Clear ×
                  </button>
                )}
              </div>

              {/* Records Table */}
              <Card>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                      {['#', 'Date', 'Day', 'Status'].map(h => (
                        <th key={h} style={{
                          padding: '12px 20px', textAlign: 'left', fontSize: 11,
                          color: 'var(--color-text3)', fontFamily: 'var(--font-mono)',
                          letterSpacing: '0.08em', fontWeight: 500,
                        }}>{h.toUpperCase()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loadingRec ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                          {[30, 90, 80, 70].map((w, j) => (
                            <td key={j} style={{ padding: '14px 20px' }}>
                              <div className="skeleton" style={{ height: 14, width: w }} />
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : filteredRecords.length === 0 ? (
                      <tr>
                        <td colSpan={4}>
                          <EmptyState
                            icon="📋"
                            title={dateFilter ? 'No records for this date' : 'No attendance records'}
                            description={dateFilter ? 'Try clearing the date filter' : 'Mark attendance to see records here'}
                          />
                        </td>
                      </tr>
                    ) : (
                      [...filteredRecords]
                        .sort((a, b) => new Date(b.date) - new Date(a.date))
                        .map((r, i) => {
                          const d = new Date(r.date + 'T00:00:00')
                          return (
                            <tr
                              key={r.id}
                              className="animate-fade-in"
                              style={{
                                borderBottom: i < filteredRecords.length - 1 ? '1px solid var(--color-border)' : 'none',
                                transition: 'background 0.1s ease',
                                animationDelay: `${i * 0.02}s`,
                              }}
                              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-surface2)'}
                              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                              <td style={{ padding: '12px 20px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-text3)' }}>
                                {String(i + 1).padStart(2, '0')}
                              </td>
                              <td style={{ padding: '12px 20px', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-text)' }}>
                                {r.date}
                              </td>
                              <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--color-text2)' }}>
                                {format(d, 'EEEE')}
                              </td>
                              <td style={{ padding: '12px 20px' }}>
                                <Badge variant={r.status === 'Present' ? 'present' : 'absent'}>{r.status}</Badge>
                              </td>
                            </tr>
                          )
                        })
                    )}
                  </tbody>
                </table>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Mark Attendance Modal */}
      <Modal open={showMark} onClose={() => setShowMark(false)} title="Mark Attendance">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Select
            label="Employee"
            value={form.employee_id}
            onChange={e => setForm(f => ({ ...f, employee_id: e.target.value }))}
          >
            <option value="">Select employee…</option>
            {employees.map(e => <option key={e.id} value={e.id}>{e.full_name} ({e.employee_id})</option>)}
          </Select>

          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text2)', letterSpacing: '0.03em', display: 'block', marginBottom: 6 }}>Date</label>
            <input
              type="date"
              value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              style={{
                width: '100%', background: 'var(--color-surface2)',
                border: '1px solid var(--color-border2)', borderRadius: 9,
                padding: '9px 13px', fontSize: 14, color: 'var(--color-text)',
                fontFamily: 'var(--font-mono)', outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-border2)'}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text2)', letterSpacing: '0.03em', display: 'block', marginBottom: 8 }}>Status</label>
            <div style={{ display: 'flex', gap: 10 }}>
              {['Present', 'Absent'].map(s => (
                <button
                  key={s}
                  onClick={() => setForm(f => ({ ...f, status: s }))}
                  style={{
                    flex: 1, padding: '10px', borderRadius: 9, cursor: 'pointer',
                    fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14,
                    border: form.status === s
                      ? `1.5px solid ${s === 'Present' ? 'var(--color-present)' : 'var(--color-absent)'}`
                      : '1.5px solid var(--color-border)',
                    background: form.status === s
                      ? (s === 'Present' ? 'var(--color-present-dim)' : 'var(--color-absent-dim)')
                      : 'var(--color-surface2)',
                    color: form.status === s
                      ? (s === 'Present' ? 'var(--color-present)' : 'var(--color-absent)')
                      : 'var(--color-text3)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {s === 'Present' ? '✅' : '❌'} {s}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <Button onClick={() => setShowMark(false)} variant="secondary" style={{ flex: 1, justifyContent: 'center' }}>
              Cancel
            </Button>
            <Button onClick={handleMark} variant="primary" disabled={saving} style={{ flex: 1, justifyContent: 'center' }}>
              {saving ? 'Saving…' : 'Mark Attendance'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
