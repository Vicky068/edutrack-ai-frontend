import React, { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { 
  Grid, 
  Paper, 
  Typography, 
  Box, 
  Button, 
  CircularProgress, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  Chip,
  Avatar
} from '@mui/material'
import { fetchAdminOverview } from '../../api/analytics'
import { fetchUsers } from '../../api/users'
import PeopleIcon from '@mui/icons-material/People'
import AssignmentIcon from '@mui/icons-material/Assignment'
import SchoolIcon from '@mui/icons-material/School'
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount'
import RateReviewIcon from '@mui/icons-material/RateReview'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import DoneAllIcon from '@mui/icons-material/DoneAll'
import PercentIcon from '@mui/icons-material/Percent'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [overviewRes, usersRes] = await Promise.all([
          fetchAdminOverview(),
          fetchUsers({ limit: 5 })
        ])
        setStats(overviewRes.data)
        setUsers(usersRes.data.users || [])
      } catch (err) {
        console.error('Failed to load admin overview', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="secondary" />
      </Box>
    )
  }

  const statItems = [
    { label: 'Total Students', value: stats?.totalStudents || 0, icon: <SchoolIcon />, color: '#1e3d59', bgColor: 'rgba(30, 61, 89, 0.06)' },
    { label: 'Total Mentors', value: stats?.totalMentors || 0, icon: <SupervisorAccountIcon />, color: '#ff9100', bgColor: 'rgba(255, 145, 0, 0.08)' },
    { label: 'Total Evaluators', value: stats?.totalEvaluators || 0, icon: <RateReviewIcon />, color: '#2e7d32', bgColor: 'rgba(46, 125, 50, 0.06)' },
    { label: 'Total Tasks', value: stats?.totalTasks || 0, icon: <AssignmentIcon />, color: '#d32f2f', bgColor: 'rgba(211, 47, 47, 0.06)' },
    { label: 'Total Submissions', value: stats?.totalSubmissions || 0, icon: <CloudUploadIcon />, color: '#0288d1', bgColor: 'rgba(2, 136, 209, 0.06)' },
    { label: 'Total Evaluations', value: stats?.totalEvaluations || 0, icon: <DoneAllIcon />, color: '#7b1fa2', bgColor: 'rgba(123, 31, 162, 0.06)' },
    { label: 'Avg Student Score', value: stats?.avgMarks ? `${stats.avgMarks.toFixed(1)}%` : 'N/A', icon: <PercentIcon />, color: '#1e3d59', bgColor: 'rgba(30, 61, 89, 0.12)', highlight: true }
  ]

  return (
    <Box className="animate-fade-in">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>Administrator Dashboard</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
            Monitor system metrics, onboard users, manage platform settings, and view system statistics.
          </Typography>
        </Box>
        <Button 
          variant="outlined" 
          color="primary"
          component={RouterLink} 
          to="/"
          sx={{ 
            borderColor: '#1e3d59', 
            color: '#1e3d59', 
            fontWeight: 700,
            borderRadius: 2.5,
            px: 3,
            '&:hover': { borderColor: '#ff9100', color: '#ff9100', backgroundColor: 'transparent' }
          }}
        >
          Go to Homepage
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {statItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={index === 6 ? 4 : 3} key={index}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 3, 
                border: '1px solid rgba(30, 61, 89, 0.06)', 
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                backgroundColor: item.highlight ? 'rgba(30, 61, 89, 0.04)' : '#ffffff',
                borderBottom: `4px solid ${item.color}`,
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 30px rgba(30, 61, 89, 0.06)'
                }
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#5c6b73', mb: 0.5, fontSize: '0.85rem' }}>
                  {item.label}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                  {item.value}
                </Typography>
              </Box>
              <Avatar 
                sx={{ 
                  backgroundColor: item.bgColor, 
                  color: item.color, 
                  width: 48, 
                  height: 48,
                  borderRadius: 3.5
                }}
              >
                {item.icon}
              </Avatar>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={4}>
        {/* User Distribution */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PeopleIcon sx={{ color: '#ff9100' }} /> User Registration Metrics
              </Typography>
              <Button 
                component={RouterLink} 
                to="/admin/users" 
                size="small" 
                sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
              >
                Manage Users
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ py: 1.5 }}>Role Profile</TableCell>
                    <TableCell align="right" sx={{ py: 1.5 }}>Count</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(stats?.usersByRole || []).map((r) => (
                    <TableRow key={r._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, textTransform: 'capitalize', color: '#1e3d59', py: 1.5 }}>{r._id}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 800, color: '#ff9100', py: 1.5 }}>{r.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Recent users list */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PeopleIcon sx={{ color: '#ff9100' }} /> Recent Onboardings
              </Typography>
              <Button 
                component={RouterLink} 
                to="/admin/analytics" 
                size="small" 
                sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
              >
                Analytics Detail
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ py: 1.5 }}>Name</TableCell>
                    <TableCell sx={{ py: 1.5 }}>Email</TableCell>
                    <TableCell sx={{ py: 1.5 }}>Role</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e3d59', py: 1.5 }}>{u.name}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73', py: 1.5 }}>{u.email}</TableCell>
                      <TableCell sx={{ py: 1.2 }}>
                        <Chip 
                          label={u.role} 
                          size="small" 
                          sx={{ 
                            textTransform: 'capitalize', 
                            height: 22, 
                            fontSize: '0.7rem', 
                            fontWeight: 800,
                            backgroundColor: 
                              u.role === 'admin' ? 'rgba(30, 61, 89, 0.08)' :
                              u.role === 'mentor' ? 'rgba(255, 145, 0, 0.1)' :
                              u.role === 'evaluator' ? 'rgba(46, 125, 50, 0.08)' :
                              'rgba(92, 107, 115, 0.08)',
                            color: 
                              u.role === 'admin' ? '#1e3d59' :
                              u.role === 'mentor' ? '#ff9100' :
                              u.role === 'evaluator' ? '#2e7d32' :
                              '#5c6b73',
                            border: '1px solid rgba(0,0,0,0.02)'
                          }} 
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
