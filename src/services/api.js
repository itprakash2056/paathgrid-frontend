import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://localhost:44339/api',
})

export const getAllStudents = () => API.get('/students')
export const getStudentById = (id) => API.get(`/students/${id}`)
export const createStudent = (data) => API.post('/students', data)
export const updateStudent = (id, data) => API.put(`/students/${id}`, data)
export const deleteStudent = (id) => API.delete(`/students/${id}`)
export const searchStudents = (query) => API.get(`/students/search?query=${query}`)

export const getAllTeachers = () => API.get('/teachers')
export const getTeacherById = (id) => API.get(`/teachers/${id}`)
export const createTeacher = (data) => API.post('/teachers', data)
export const updateTeacher = (id, data) => API.put(`/teachers/${id}`, data)
export const deleteTeacher = (id) => API.delete(`/teachers/${id}`)

export const getAttendanceByDate = (date) => API.get(`/attendance?date=${date}`)
export const markAttendance = (data) => API.post('/attendance', data)
export const getStudentAttendance = (studentId) => API.get(`/attendance/student/${studentId}`)

export const getAllFees = () => API.get('/fees')
export const getFeesByStudent = (studentId) => API.get(`/fees/student/${studentId}`)
export const getUnpaidFees = () => API.get('/fees/unpaid')
export const createFee = (data) => API.post('/fees', data)
export const markFeePaid = (id) => API.put(`/fees/${id}/pay`)