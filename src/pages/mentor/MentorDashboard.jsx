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
import { fetchMentorPerformance } from '../../api/analytics'
import { fetchTasks } from '../../api/tasks'
import AssignmentIcon from '@mui/icons-material/Assignment'
import GroupsIcon from '@mui/icons-material/Groups'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import PersonIcon from '@mui/icons-material/Person'

export default function MentorDashboard() {
  const [performance, setPerformance] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [perfRes, tasksRes] = await Promise.all([
          fetchMentorPerformance(),
          fetchTasks({ limit: 5 })
        ])
        setPerformance(perfRes.data.performance || [])
        setTasks(tasksRes.data.tasks || [])
      } catch (err) {
        console.error('Failed to load mentor dashboard data', err)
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
    { label: 'Total Tasks Designed', value: tasks.length || 0, icon: <AssignmentIcon />, color: '#1e3d59', bgColor: 'rgba(30, 61, 89, 0.06)' },
    { label: 'Assigned Cohorts', value: 'Active', icon: <GroupsIcon />, color: '#ff9100', bgColor: 'rgba(255, 145, 0, 0.08)' },
    { label: 'Cohort Top Score', value: performance.length > 0 && performance[0].avgMarks ? `${performance[0].avgMarks.toFixed(1)}%` : 'N/A', icon: <EmojiEventsIcon />, color: '#2e7d32', bgColor: 'rgba(46, 125, 50, 0.06)' }
  ]

  return (
    <Box className="animate-fade-in">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>Mentor Workspace</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
            Design assignments, track student analytics, and review performance reports.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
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
          <Button 
            variant="contained" 
            color="secondary" 
            component={RouterLink} 
            to="/mentor/tasks/create"
            sx={{ 
              backgroundColor: '#ff9100', 
              color: '#fff', 
              fontWeight: 800, 
              borderRadius: 2.5,
              px: 3,
              boxShadow: '0 4px 12px rgba(255, 145, 0, 0.25)',
              '&:hover': { 
                backgroundColor: '#e07e00',
                boxShadow: '0 6px 16px rgba(255, 145, 0, 0.35)'
              } 
            }}
          >
            Create New Task
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {statItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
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
        {/* Mentor Tasks */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <AssignmentIcon sx={{ color: '#ff9100' }} /> Assignments Created
              </Typography>
              <Button 
                component={RouterLink} 
                to="/mentor/tasks" 
                size="small" 
                sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
              >
                View All
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ py: 1.5 }}>Task Title</TableCell>
                    <TableCell sx={{ py: 1.5 }}>Difficulty</TableCell>
                    <TableCell sx={{ py: 1.5 }}>Due Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tasks.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                        No assignments created yet.
                      </TableCell>
                    </TableRow>
                  ) : (
                    tasks.slice(0, 5).map((t) => (
                      <TableRow key={t._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e3d59', py: 1.5 }}>{t.title}</TableCell>
                        <TableCell sx={{ py: 1.2 }}>
                          <Chip 
                            label={t.difficulty} 
                            size="small" 
                            sx={{ 
                              textTransform: 'capitalize', 
                              height: 20, 
                              fontSize: '0.65rem', 
                              fontWeight: 800,
                              backgroundColor: 
                                t.difficulty === 'hard' ? 'rgba(211, 47, 47, 0.08)' :
                                t.difficulty === 'medium' ? 'rgba(255, 145, 0, 0.08)' :
                                'rgba(46, 125, 50, 0.08)',
                              color: 
                                t.difficulty === 'hard' ? '#d32f2f' :
                                t.difficulty === 'medium' ? '#ff9100' :
                                '#2e7d32',
                              border: '1px solid rgba(0,0,0,0.01)'
                            }} 
                          />
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73', py: 1.5 }}>
                          {t.deadline ? new Date(t.deadline).toLocaleDateString() : 'N/A'}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Student Performance */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PersonIcon sx={{ color: '#ff9100' }} /> Student Performance Leaderboard
              </Typography>
              <Button 
                component={RouterLink} 
                to="/mentor/students" 
                size="small" 
                sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
              >
                View Detailed list
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ py: 1.5 }}>Student Name</TableCell>
                    <TableCell sx={{ py: 1.5 }} align="right">Avg Marks</TableCell>
                    <TableCell sx={{ py: 1.5 }} align="right">Evaluations</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {performance.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                        No records found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    performance.slice(0, 5).map((p) => (
                      <TableRow key={p._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e3d59', py: 1.5 }}>{p.name}</TableCell>
                        <TableCell align="right" sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#ff9100', py: 1.5 }}>
                          {p.avgMarks ? `${p.avgMarks.toFixed(1)}%` : 'N/A'}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: '0.85rem', color: '#5c6b73', py: 1.5 }}>{p.totalEvaluations}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
