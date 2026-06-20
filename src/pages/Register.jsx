import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from '../store/authSlice'
import { TextField, Button, Box, Typography, Paper, Link, InputAdornment, Container } from '@mui/material'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'

export default function Register() {
  const { register, handleSubmit } = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((s) => s.auth)

  const onSubmit = async (data) => {
    // Default all registered users to student for portal safety
    const res = await dispatch(registerUser(data))
    if (res.type === 'auth/register/fulfilled') {
      navigate('/student')
    }
  }

  return (
    <Box sx={{ 
      position: 'relative', 
      minHeight: '82vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      py: 4,
      overflow: 'hidden'
    }}>
      {/* Background radial highlight orbs */}
      <Box sx={{
        position: 'absolute',
        width: 320,
        height: 320,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,145,0,0.08) 0%, rgba(255,145,0,0) 70%)',
        top: '15%',
        left: '20%',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      <Box sx={{
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(30,61,89,0.05) 0%, rgba(30,61,89,0) 70%)',
        bottom: '10%',
        right: '15%',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 1 }} className="animate-fade-in">
        <Paper 
          elevation={6} 
          sx={{ 
            p: { xs: 4, sm: 5 }, 
            borderRadius: 4, 
            borderTop: '6px solid #ff9100',
            boxShadow: '0 15px 40px rgba(30, 61, 89, 0.08)'
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', mb: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#1e3d59', letterSpacing: '-0.5px' }}>EduTrack</Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#ff9100', letterSpacing: '-0.5px' }}>AI</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500, textAlign: 'center' }}>
              Create an account to start your learning track.
            </Typography>
          </Box>

          {error && (
            <Box sx={{ p: 2, mb: 3, borderRadius: 2, backgroundColor: 'rgba(211, 47, 47, 0.06)', border: '1px solid rgba(211, 47, 47, 0.15)' }}>
              <Typography variant="body2" color="error" align="center" sx={{ fontWeight: 600 }}>
                {error.message || 'Registration failed. Please try again.'}
              </Typography>
            </Box>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField 
              fullWidth 
              label="Full Name" 
              margin="normal" 
              variant="outlined"
              placeholder="John Doe"
              {...register('name', { required: true })} 
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 1.5 }}
            />
            <TextField 
              fullWidth 
              label="Email Address" 
              margin="normal" 
              variant="outlined"
              placeholder="name@email.com"
              {...register('email', { required: true })} 
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 1.5 }}
            />
            <TextField 
              fullWidth 
              label="Password" 
              type="password" 
              margin="normal" 
              variant="outlined"
              placeholder="••••••••"
              {...register('password', { required: true })} 
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />
            
            <Button 
              type="submit" 
              fullWidth
              variant="contained" 
              disabled={loading} 
              size="large"
              sx={{ 
                py: 1.5,
                fontSize: '1rem',
                backgroundColor: '#ff9100', 
                color: '#ffffff',
                fontWeight: 800,
                boxShadow: '0px 6px 18px rgba(255, 145, 0, 0.25)',
                '&:hover': { 
                  backgroundColor: '#e07e00',
                  boxShadow: '0px 8px 22px rgba(255, 145, 0, 0.4)'
                } 
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <Box sx={{ textAlign: 'center', mt: 3.5 }}>
            <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
              Already have an account?{' '}
              <Link 
                component={RouterLink} 
                to="/login" 
                sx={{ 
                  color: '#ff9100', 
                  fontWeight: 700, 
                  textDecoration: 'none', 
                  '&:hover': { textDecoration: 'underline' } 
                }}
              >
                Sign in here
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}
