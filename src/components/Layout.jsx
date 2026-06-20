import React from 'react'
import { Outlet, Link as RouterLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import { Container, AppBar, Toolbar, Typography, Button, Box, Link } from '@mui/material'

export default function Layout() {
  const { token, user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const getDashboardPath = (role) => {
    if (role === 'admin') return '/admin'
    if (role === 'mentor') return '/mentor'
    if (role === 'evaluator') return '/evaluator'
    if (role === 'student') return '/student'
    return '/'
  }

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={1} 
        sx={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #eef2f6'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: '48px !important', px: 2 }}>
          <Typography 
            variant="h6" 
            component={RouterLink} 
            to="/" 
            sx={{ 
              textDecoration: 'none', 
              fontWeight: 800, 
              display: 'flex', 
              alignItems: 'center',
              fontSize: '1.15rem'
            }}
          >
            <span style={{ color: '#1e3d59' }}>EduTrack</span>
            <span style={{ color: '#ff9100', marginLeft: '4px' }}>AI</span>
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Button 
              component={RouterLink} 
              to="/" 
              size="small"
              sx={{ color: '#1e3d59', hover: { color: '#ff9100' }, fontWeight: 700, fontSize: '0.8rem', py: 0.5 }}
            >
              Home
            </Button>
            
            {token && user ? (
              <>
                <Button 
                  variant="outlined" 
                  color="primary" 
                  component={RouterLink} 
                  to={getDashboardPath(user.role)}
                  size="small"
                  sx={{ borderColor: '#1e3d59', color: '#1e3d59', fontWeight: 700, fontSize: '0.8rem', py: 0.5 }}
                >
                  Dashboard
                </Button>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  onClick={handleLogout}
                  size="small"
                  sx={{ backgroundColor: '#ff9100', fontWeight: 700, fontSize: '0.8rem', py: 0.5, '&:hover': { backgroundColor: '#ff6e40' } }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button 
                variant="contained" 
                color="secondary" 
                component={RouterLink} 
                to="/login"
                size="small"
                sx={{ 
                  backgroundColor: '#ff9100', 
                  color: '#ffffff',
                  fontWeight: 700,
                  px: 2,
                  py: 0.5,
                  fontSize: '0.8rem',
                  '&:hover': { backgroundColor: '#e07e00' } 
                }}
              >
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>
      <Box>
        <Outlet />
      </Box>
    </>
  )
}


