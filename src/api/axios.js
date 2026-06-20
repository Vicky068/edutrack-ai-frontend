import axios from 'axios'

// Use a single API base constant so it's easy to override in env
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://edutrack-ai-backend-56ht.onrender.com/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common['Authorization']
  }
}

export default api
