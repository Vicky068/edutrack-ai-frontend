import React, { useState } from 'react'
import { 
  IconButton, 
  Avatar, 
  Menu, 
  MenuItem, 
  ListItemIcon, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Box, 
  Typography, 
  Chip 
} from '@mui/material'
import Logout from '@mui/icons-material/Logout'
import Person from '@mui/icons-material/Person'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice'
import { useNavigate } from 'react-router-dom'

export default function ProfileMenu() {
  const [anchorEl, setAnchorEl] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const open = Boolean(anchorEl)
  
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((s) => s.auth)

  const handleOpen = (e) => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const handleLogout = () => {
    dispatch(logout())
    handleClose()
    navigate('/login')
  }

  const handleOpenProfile = () => {
    handleClose()
    setProfileOpen(true)
  }

  return (
    <>
      <IconButton onClick={handleOpen} size="large" sx={{ ml: 1 }} color="inherit">
        <Avatar sx={{ width: 36, height: 36, bgcolor: '#ff9100' }}>
          {user?.name ? user.name[0].toUpperCase() : 'U'}
        </Avatar>
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose} keepMounted>
        <MenuItem onClick={handleOpenProfile}>
          <ListItemIcon><Person fontSize="small"/></ListItemIcon>
          Profile Details
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon><Logout fontSize="small"/></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* User Profile Details Modal */}
      <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, color: '#1e3d59' }}>User Profile</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 2 }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: '#ff9100', fontSize: '2.5rem', mb: 2, fontWeight: 700 }}>
              {user?.name ? user.name[0].toUpperCase() : 'U'}
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>{user?.name}</Typography>
            <Chip label={user?.role} color="primary" sx={{ textTransform: 'capitalize', fontWeight: 700, mb: 3 }} />
            
            <Box sx={{ width: '100%', borderTop: '1px solid #eef2f6', pt: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#5c6b73' }}>Email Address:</Typography>
                <Typography variant="body2" sx={{ color: '#1e3d59', fontWeight: 600 }}>{user?.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#5c6b73' }}>Joined Portal:</Typography>
                <Typography variant="body2" sx={{ color: '#1e3d59', fontWeight: 600 }}>Active Member</Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProfileOpen(false)} sx={{ fontWeight: 700, color: '#ff9100' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

