import api from './axios'

export const fetchAdminOverview = () => api.get('/admin/analytics/overview')
export const fetchMentorPerformance = () => api.get('/mentor/analytics/student-performance')
export const fetchStudentProgress = () => api.get('/student/analytics/progress')

export default { fetchAdminOverview, fetchMentorPerformance, fetchStudentProgress }
