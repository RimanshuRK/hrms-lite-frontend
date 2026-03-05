import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export const getEmployees = () => api.get('/employees/')
export const createEmployee = (data) => api.post('/employees/', data)
export const deleteEmployee = (id) => api.delete(`/employees/${id}`)

export const getAttendance = (employeeId) => api.get(`/attendance/${employeeId}`)
export const markAttendance = (data) => api.post('/attendance/', data)
export const getTodaySummary = () => api.get('/attendance/summary/today')

export default api
