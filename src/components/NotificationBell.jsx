import React, { useEffect, useState } from 'react'
import { IconButton, Badge, Menu, MenuItem, ListItemText, Typography, Snackbar, Alert, Button, Box, Divider } from '@mui/material'
import NotificationsIcon from '@mui/icons-material/Notifications'
import { getSocket, initSocket } from '../socket'
import { useSelector } from 'react-redux'
import { fetchMyNotifications, markAllNotificationsRead } from '../api/notifications'

export default function NotificationBell() {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const [notifications, setNotifications] = useState([])
  
  // Toast notification state
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  
  const token = useSelector((s) => s.auth.token)

  const loadNotifications = async () => {
    if (!token) return
    try {
      const res = await fetchMyNotifications()
      setNotifications(res.data.notifications || [])
    } catch (err) {
      console.error('Failed to load notifications', err)
    }
  }

  useEffect(() => {
    if (token) {
      loadNotifications()
      initSocket(token)
    }
  }, [token])

  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    const handler = (payload) => {
      // Add incoming socket notification to the front of list
      setNotifications((prev) => [payload, ...prev])
      
      // Trigger top alert popup
      setSnackbarMessage(payload.message || payload.data?.message || 'New notification received')
      setSnackbarOpen(true)
    }
    
    socket.on('notification', handler)
    return () => {
      socket.off('notification', handler)
    }
  }, [token])

  const handleOpen = (e) => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead()
      // Update local state to show all as read
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    } catch (err) {
      console.error('Failed to mark all as read', err)
    }
    handleClose()
  }

  // Count unread notifications
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <>
      <IconButton color="inherit" onClick={handleOpen} size="large">
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      
      <Menu 
        anchorEl={anchorEl} 
        open={open} 
        onClose={handleClose} 
        keepMounted
        PaperProps={{
          sx: { width: 320, maxHeight: 400, borderRadius: 3, mt: 1.5 }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 2, py: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59' }}>
            Notifications
          </Typography>
          {unreadCount > 0 && (
            <Button 
              size="small" 
              onClick={handleMarkAllRead} 
              sx={{ textTransform: 'none', fontWeight: 700, color: '#ff9100', fontSize: '0.75rem', p: 0 }}
            >
              Mark all as read
            </Button>
          )}
        </Box>
        <Divider sx={{ my: 0.5 }} />
        
        {notifications.length === 0 ? (
          <MenuItem onClick={handleClose}>
            <ListItemText 
              primary="No notifications" 
              primaryTypographyProps={{ sx: { color: 'text.secondary', align: 'center', py: 1 } }} 
            />
          </MenuItem>
        ) : (
          notifications.map((n) => {
            const isUnread = !n.read
            return (
              <MenuItem 
                key={n._id || n.id} 
                onClick={handleClose}
                sx={{ 
                  backgroundColor: isUnread ? 'rgba(255, 145, 0, 0.04)' : 'transparent',
                  borderLeft: isUnread ? '3px solid #ff9100' : '3px solid transparent',
                  py: 1
                }}
              >
                <ListItemText 
                  primary={n.message || n.data?.message || n.text} 
                  primaryTypographyProps={{ 
                    sx: { 
                      fontSize: '0.85rem', 
                      fontWeight: isUnread ? 700 : 500,
                      color: isUnread ? '#1e3d59' : 'text.primary',
                      whiteSpace: 'normal'
                    } 
                  }}
                  secondary={new Date(n.createdAt || Date.now()).toLocaleDateString() + ' ' + new Date(n.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  secondaryTypographyProps={{ sx: { fontSize: '0.7rem' } }}
                />
              </MenuItem>
            )
          })
        )}
      </Menu>

      {/* Snackbar Alert on Header viewport */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: 7 }} // offsets below header app bar
      >
        <Alert 
          onClose={() => setSnackbarOpen(false)} 
          severity="info" 
          sx={{ 
            width: '100%', 
            borderRadius: 3.5, 
            fontWeight: 700,
            color: '#1e3d59',
            backgroundColor: '#ffffff',
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            borderLeft: '5px solid #ff9100'
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  )
}
