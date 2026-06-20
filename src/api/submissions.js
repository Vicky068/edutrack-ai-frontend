import api from './axios'

export const submitAssignment = (formData) => api.post('/student/submissions', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const fetchMySubmissions = () => api.get('/student/submissions')
export const getSubmission = (id) => api.get(`/student/submissions/${id}`)

export default { submitAssignment, fetchMySubmissions, getSubmission }
