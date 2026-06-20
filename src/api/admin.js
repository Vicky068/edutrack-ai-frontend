import api from './axios'

export const fetchAdminTasks = (params) => api.get('/admin/tasks', { params })
export const fetchAdminSubmissions = (params) => api.get('/admin/submissions', { params })
export const fetchAdminEvaluations = (params) => api.get('/admin/evaluations', { params })
export const fetchAdminNotifications = () => api.get('/admin/notifications')
export const fetchAdminPerformance = () => api.get('/admin/performance')
export const fetchAdminAIInsights = () => api.get('/admin/ai-insights')
