import { io } from 'socket.io-client'

let socket = null

export function initSocket(token) {
  if (socket) return socket
  const base = import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'
  socket = io(base, { auth: { token } })

  socket.on('connect', () => {
    console.log('Socket connected', socket.id)
  })
  socket.on('disconnect', () => {
    console.log('Socket disconnected')
  })

  return socket
}

export function getSocket() { return socket }

export function closeSocket() { if (socket) { socket.disconnect(); socket = null } }
