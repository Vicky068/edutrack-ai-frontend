import api from './axios'

export const fetchMyNotifications = () => api.get('/notifications')
export const markAllNotificationsRead = () => api.put('/notifications/read')
export const markNotificationRead = (id) => api.put(`/notifications/${id}/read`)
