import React from 'react'
import { AppBar, Toolbar, IconButton, Typography, Box } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationBell from './NotificationBell'
import ProfileMenu from './ProfileMenu'

import { Link as RouterLink } from 'react-router-dom'

export default function Navbar({ onMenuClick }) {
  return (
    <AppBar position="fixed" color="primary" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      <Toolbar sx={{ minHeight: '48px !important', px: 2 }}>
        <IconButton color="inherit" edge="start" onClick={onMenuClick} sx={{ mr: 2 }} size="medium">
          <MenuIcon />
        </IconButton>
        <Typography 
          variant="h6" 
          component={RouterLink} 
          to="/" 
          sx={{ 
            flexGrow: 1, 
            textDecoration: 'none', 
            color: 'inherit',
            fontWeight: 800,
            letterSpacing: '0.5px',
            fontSize: '1.1rem'
          }}
        >
          EduTrack AI
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <NotificationBell />
          <ProfileMenu />
        </Box>
      </Toolbar>
    </AppBar>
  )
}
