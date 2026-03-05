import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { getEmployees, createEmployee, deleteEmployee } from '../api'
import { PageHeader, Card, Button, Badge, Avatar, Modal, Input, Select, EmptyState, Table } from '../components/UI'

const DEPARTMENTS = ['Engineering','Product','Design','Marketing','Sales','HR','Finance','Operations','Legal','Support']

const initialForm = { employee_id: '', full_name: '', email: '', department: '' }

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const loadEmployees = () => {
    setLoading(true)
    getEmployees()
      .then(r => setEmployees(r.data))
      .catch(() => toast.error('Failed to load employees'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadEmployees() }, [])

  const filtered = employees.filter(e => {
    const q = search.toLowerCase()
    const matchSearch = !q || e.full_name.toLowerCase().includes(q) || e.employee_id.toLowerCase().includes(q) || e.email.toLowerCase().includes(q)
    const matchDept = !deptFilter || e.department === deptFilter
    return matchSearch && matchDept
  })

  const departments = [...new Set(employees.map(e => e.department))]

  const validate = () => {
    const errs = {}
    if (!form.employee_id.trim()) errs.employee_id = 'Required'
    if (!form.full_name.trim()) errs.full_name = 'Required'
    if (!form.email.trim()) errs.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email'
    if (!form.department) errs.department = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleAdd = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      await createEmployee(form)
      toast.success(`${form.full_name} added successfully`)
      setShowAdd(false)
      setForm(initialForm)
      loadEmployees()
    } catch (err) {
      const msg = err.response?.data?.detail || 'Failed to add employee'
      toast.error(msg)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteEmployee(deleteTarget.id)
      toast.success(`${deleteTarget.full_name} removed`)
      setDeleteTarget(null)
      loadEmployees()
    } catch {
      toast.error('Failed to delete employee')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Employees"
        subtitle={`${employees.length} total ${employees.length === 1 ? 'employee' : 'employees'}`}
        action={
          <Button onClick={() => { setShowAdd(true); setForm(initialForm); setErrors({}) }} variant="primary">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Add Employee
          </Button>
        }
      />

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text3)' }}>
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, ID, or email…"
            style={{
              background: 'var(--color-surface)', border: '1px solid var(--color-border)',
              borderRadius: 10, padding: '9px 12px 9px 36px', fontSize: 14,
              color: 'var(--color-text)', fontFamily: 'var(--font-body)',
              width: '100%', outline: 'none',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          />
        </div>
        <select
          value={deptFilter}
          onChange={e => setDeptFilter(e.target.value)}
          style={{
            background: 'var(--color-surface)', border: '1px solid var(--color-border)',
            borderRadius: 10, padding: '9px 14px', fontSize: 14,
            color: deptFilter ? 'var(--color-text)' : 'var(--color-text3)',
            fontFamily: 'var(--font-body)', outline: 'none', cursor: 'pointer',
          }}
        >
          <option value="">All Departments</option>
          {departments.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Table */}
      <Card>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              {['Employee', 'Employee ID', 'Email', 'Department', 'Action'].map(h => (
                <th key={h} style={{
                  padding: '12px 20px', textAlign: 'left', fontSize: 11,
                  color: 'var(--color-text3)', fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.08em', fontWeight: 500,
                }}>{h.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '14px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 9 }} />
                      <div className="skeleton" style={{ height: 14, width: 120 }} />
                    </div>
                  </td>
                  {[80,140,90,60].map((w,j) => (
                    <td key={j} style={{ padding: '14px 20px' }}>
                      <div className="skeleton" style={{ height: 14, width: w }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState
                    icon="👤"
                    title={search || deptFilter ? 'No results found' : 'No employees yet'}
                    description={search || deptFilter ? 'Try adjusting your search or filter' : 'Add your first employee to get started'}
                    action={!search && !deptFilter && (
                      <Button onClick={() => setShowAdd(true)} variant="primary">Add First Employee</Button>
                    )}
                  />
                </td>
              </tr>
            ) : (
              filtered.map((emp, i) => (
                <tr
                  key={emp.id}
                  className="animate-fade-in"
                  style={{
                    borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border)' : 'none',
                    transition: 'background 0.1s ease',
                    animationDelay: `${i * 0.03}s`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--color-surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar name={emp.full_name} size={36} />
                      <span style={{ fontWeight: 500, fontSize: 14, color: 'var(--color-text)' }}>{emp.full_name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-text2)', background: 'var(--color-surface2)', padding: '3px 8px', borderRadius: 5 }}>
                      {emp.employee_id}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: 'var(--color-text2)' }}>{emp.email}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <Badge variant="blue">{emp.department}</Badge>
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <Button onClick={() => setDeleteTarget(emp)} variant="danger" size="sm">
                      <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Remove
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>

      {/* Add Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Employee">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Input
              label="Employee ID"
              placeholder="e.g. EMP001"
              value={form.employee_id}
              onChange={e => setForm(f => ({ ...f, employee_id: e.target.value }))}
              error={errors.employee_id}
            />
            <Input
              label="Full Name"
              placeholder="John Doe"
              value={form.full_name}
              onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
              error={errors.full_name}
            />
          </div>
          <Input
            label="Email Address"
            type="email"
            placeholder="john@company.com"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            error={errors.email}
          />
          <Select
            label="Department"
            value={form.department}
            onChange={e => setForm(f => ({ ...f, department: e.target.value }))}
            error={errors.department}
          >
            <option value="">Select department…</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </Select>
          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <Button onClick={() => setShowAdd(false)} variant="secondary" style={{ flex: 1, justifyContent: 'center' }}>
              Cancel
            </Button>
            <Button onClick={handleAdd} variant="primary" disabled={saving} style={{ flex: 1, justifyContent: 'center' }}>
              {saving ? 'Adding…' : 'Add Employee'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Remove Employee">
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px', background: 'var(--color-surface2)', borderRadius: 10, marginBottom: 14 }}>
            {deleteTarget && <Avatar name={deleteTarget.full_name} size={40} />}
            <div>
              <div style={{ fontWeight: 500, color: 'var(--color-text)' }}>{deleteTarget?.full_name}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text3)', fontFamily: 'var(--font-mono)' }}>{deleteTarget?.employee_id}</div>
            </div>
          </div>
          <p style={{ fontSize: 14, color: 'var(--color-text2)', lineHeight: 1.6 }}>
            This will permanently delete the employee and all their attendance records. This action cannot be undone.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button onClick={() => setDeleteTarget(null)} variant="secondary" style={{ flex: 1, justifyContent: 'center' }}>
            Cancel
          </Button>
          <Button onClick={handleDelete} variant="danger" disabled={deleting} style={{ flex: 1, justifyContent: 'center' }}>
            {deleting ? 'Removing…' : 'Remove Employee'}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
