import api from './axios'
 
export const fetchTasks = (params) => api.get('/mentor/tasks', { params })
export const getTask = (id) => api.get(`/mentor/tasks/${id}`)
export const createTask = (data) => api.post('/mentor/tasks', data)
export const updateTask = (id, data) => api.put(`/mentor/tasks/${id}`, data)
export const deleteTask = (id) => api.delete(`/mentor/tasks/${id}`)
export const fetchStudentsForAssignment = () => api.get('/mentor/students')
export const fetchStudentTasks = () => api.get('/student/tasks')
export const fetchStudentTaskDetail = (id) => api.get(`/student/tasks/${id}`)
export const fetchStudentPerformanceDetail = (studentId) => api.get(`/mentor/students/${studentId}/tasks`)
 
export default { fetchTasks, getTask, createTask, updateTask, deleteTask, fetchStudentsForAssignment, fetchStudentTasks, fetchStudentTaskDetail, fetchStudentPerformanceDetail }

