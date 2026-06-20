import React from 'react'
import { Box, Toolbar, CssBaseline, Button } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const drawerWidth = 240

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen)
  
  const location = useLocation()
  const navigate = useNavigate()

  // Main dashboard homepages where we don't need a back button
  const homeRoutes = ['/admin', '/admin/dashboard', '/mentor', '/evaluator', '/student', '/']
  const showBackButton = !homeRoutes.includes(location.pathname)

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Navbar onMenuClick={handleDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Box component="main" sx={{ flexGrow: 1, p: 4, pt: 1, width: { sm: `calc(100% - ${drawerWidth}px)` } }}>
        <Toolbar sx={{ minHeight: '48px !important' }} />
        <Box sx={{ height: 5 }} />
        {showBackButton && (
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              mb: 2,
              color: '#1e3d59',
              fontWeight: 700,
              textTransform: 'none',
              fontSize: '0.9rem',
              '&:hover': {
                color: '#ff9100',
                backgroundColor: 'transparent'
              }
            }}
          >
            Back
          </Button>
        )}
        {children}
      </Box>
    </Box>
  )
}
