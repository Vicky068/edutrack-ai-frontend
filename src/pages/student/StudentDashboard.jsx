import React, { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { 
  Grid, 
  Paper, 
  Typography, 
  Box, 
  Button, 
  CircularProgress, 
  Card, 
  CardContent, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Link,
  Chip,
  Stack,
  Divider,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton
} from '@mui/material'
import { fetchStudentProgress } from '../../api/analytics'
import { fetchStudentTasks } from '../../api/tasks'
import { fetchMySubmissions } from '../../api/submissions'
import { fetchLatestRecommendations } from '../../api/ai'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import AssignmentIcon from '@mui/icons-material/Assignment'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import DoneAllIcon from '@mui/icons-material/DoneAll'
import PercentIcon from '@mui/icons-material/Percent'
import CloseIcon from '@mui/icons-material/Close'
import DateRangeIcon from '@mui/icons-material/DateRange'
import PersonIcon from '@mui/icons-material/Person'

export default function StudentDashboard() {
  const [stats, setStats] = useState(null)
  const [tasks, setTasks] = useState([])
  const [subs, setSubs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTask, setSelectedTask] = useState(null)
  const [open, setOpen] = useState(false)
  const [latestEval, setLatestEval] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [progressRes, tasksRes, subsRes, aiRes] = await Promise.all([
          fetchStudentProgress(),
          fetchStudentTasks(),
          fetchMySubmissions(),
          fetchLatestRecommendations().catch(err => { console.error('fetch recommendations error', err); return { data: {} } })
        ])
        setStats(progressRes.data)
        setTasks((tasksRes.data.tasks || []).slice(0, 3))
        setSubs((subsRes.data.submissions || []).slice(0, 3))
        setLatestEval(aiRes?.data?.evaluation || null)
      } catch (err) {
        console.error('Failed to load student dashboard data', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const getDifficultyColor = (diff) => {
    if (diff === 'easy') return 'success'
    if (diff === 'medium') return 'warning'
    if (diff === 'hard') return 'error'
    return 'default'
  }

  const handleOpenDetails = (task) => {
    setSelectedTask(task)
    setOpen(true)
  }

  const handleClose = () => {
    setSelectedTask(null)
    setOpen(false)
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="secondary" />
      </Box>
    )
  }

  const statItems = [
    { label: 'Assigned Tasks', value: stats?.totalAssigned || 0, icon: <AssignmentIcon />, color: '#1e3d59', bgColor: 'rgba(30, 61, 89, 0.06)' },
    { label: 'Submitted Work', value: stats?.submittedCount || 0, icon: <CloudUploadIcon />, color: '#ff9100', bgColor: 'rgba(255, 145, 0, 0.08)' },
    { label: 'Approved Tasks', value: stats?.approvedCount || 0, icon: <DoneAllIcon />, color: '#2e7d32', bgColor: 'rgba(46, 125, 50, 0.06)' },
    { label: 'Average Marks', value: stats?.avgMarks ? `${stats.avgMarks.toFixed(1)}%` : 'N/A', icon: <PercentIcon />, color: '#1e3d59', bgColor: 'rgba(30, 61, 89, 0.12)', highlight: true }
  ]

  return (
    <Box className="animate-fade-in">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>Student Portal</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
            Welcome back! Here is a summary of your academic track and recent tasks. Click any task to view description details.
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
          <Grid item xs={12} sm={6} md={3} key={index}>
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
        {/* Assigned Tasks */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <AssignmentIcon sx={{ color: '#ff9100' }} /> Tasks Assigned
              </Typography>
              <Button 
                component={RouterLink} 
                to="/student/tasks" 
                size="small" 
                sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
              >
                View All
              </Button>
            </Box>

            {tasks.length === 0 ? (
              <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73', fontWeight: 500 }}>
                No tasks assigned currently.
              </Box>
            ) : (
              <Stack spacing={2.5}>
                {tasks.map((task) => (
                  <Card 
                    key={task._id} 
                    variant="outlined" 
                    onClick={() => handleOpenDetails(task)}
                    sx={{ 
                      borderRadius: 3, 
                      borderColor: 'rgba(30, 61, 89, 0.08)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease-in-out',
                      '&:hover': {
                        borderColor: 'rgba(255, 145, 0, 0.4)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 15px rgba(30, 61, 89, 0.03)'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5, alignItems: 'center' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                          {task.title}
                        </Typography>
                        <Chip 
                          label={task.difficulty} 
                          size="small" 
                          sx={{ 
                            textTransform: 'capitalize', 
                            height: 20, 
                            fontSize: '0.65rem', 
                            fontWeight: 800,
                            backgroundColor: 
                              task.difficulty === 'hard' ? 'rgba(211, 47, 47, 0.08)' :
                              task.difficulty === 'medium' ? 'rgba(255, 145, 0, 0.08)' :
                              'rgba(46, 125, 50, 0.08)',
                            color: 
                              task.difficulty === 'hard' ? '#d32f2f' :
                              task.difficulty === 'medium' ? '#ff9100' :
                              '#2e7d32',
                            border: '1px solid rgba(0,0,0,0.01)'
                          }} 
                        />
                      </Box>
                      <Typography variant="body2" sx={{ color: '#5c6b73', mb: 3, fontSize: '0.85rem', lineHeight: 1.5 }} noWrap>
                        {task.description}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 600 }}>
                          Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'None'}
                        </Typography>
                        <Button 
                          variant="contained" 
                          color="secondary"
                          size="small" 
                          component={RouterLink} 
                          to={`/student/submissions/upload?taskId=${task._id}`}
                          onClick={(e) => e.stopPropagation()}
                          sx={{ 
                            py: 0.5, 
                            px: 2, 
                            borderRadius: 2, 
                            backgroundColor: '#ff9100', 
                            color: '#fff', 
                            fontWeight: 700, 
                            boxShadow: '0 2px 8px rgba(255, 145, 0, 0.15)',
                            '&:hover': { 
                              backgroundColor: '#e07e00',
                              boxShadow: '0 4px 12px rgba(255, 145, 0, 0.3)'
                            } 
                          }}
                        >
                          Submit
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid>

        {/* Submissions list */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <CloudUploadIcon sx={{ color: '#ff9100' }} /> Recent Submissions
              </Typography>
              <Button 
                component={RouterLink} 
                to="/student/submissions" 
                size="small" 
                sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
              >
                History
              </Button>
            </Box>

            <Box sx={{ flexGrow: 1 }}>
              {subs.length === 0 ? (
                <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73', fontWeight: 500 }}>
                  No uploads submitted yet.
                </Box>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ py: 1.5 }}>Task</TableCell>
                        <TableCell sx={{ py: 1.5 }}>Submitted</TableCell>
                        <TableCell sx={{ py: 1.5 }}>Submitted Material</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {subs.map((s) => (
                        <TableRow key={s._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                          <TableCell sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e3d59', py: 1.5 }}>{s.taskId?.title || s.taskId}</TableCell>
                          <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73', py: 1.5 }}>{new Date(s.submittedAt).toLocaleDateString()}</TableCell>
                          <TableCell sx={{ fontSize: '0.85rem', py: 1.5 }}>
                            <Box sx={{ display: 'flex', gap: 1.5 }}>
                              {s.fileUrl && (
                                <Link 
                                  href={s.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${s.fileUrl}` : s.fileUrl} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  sx={{ 
                                    color: '#ff9100', 
                                    fontWeight: 700, 
                                    textDecoration: 'none',
                                    '&:hover': { textDecoration: 'underline' } 
                                  }}
                                >
                                  Download File
                                </Link>
                              )}
                              {s.projectLink && (
                                <Link 
                                  href={s.projectLink} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  sx={{ 
                                    color: '#ff9100', 
                                    fontWeight: 700, 
                                    textDecoration: 'none',
                                    '&:hover': { textDecoration: 'underline' } 
                                  }}
                                >
                                  Project Link
                                </Link>
                              )}
                              {!s.fileUrl && !s.projectLink && '-'}
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            {latestEval && latestEval.aiRecommendations ? (
              <Box 
                sx={{ 
                  p: 3, 
                  background: 'linear-gradient(135deg, rgba(30, 61, 89, 0.03) 0%, rgba(255, 145, 0, 0.03) 100%)', 
                  borderRadius: 3.5, 
                  border: '1px solid rgba(30, 61, 89, 0.08)',
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: 2
                }}
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <AutoAwesomeIcon sx={{ color: '#ff9100', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                    AI Recommendations for '{latestEval.submissionId?.taskId?.title || 'Coursework'}'
                  </Typography>
                </Box>
                
                {latestEval.aiRecommendations.motivation && (
                  <Box sx={{ px: 2, py: 1.5, bgcolor: '#ffffff', borderRadius: 2, borderLeft: '3px solid #ff9100' }}>
                    <Typography variant="body2" sx={{ color: '#5c6b73', fontStyle: 'italic', fontSize: '0.85rem' }}>
                      "{latestEval.aiRecommendations.motivation}"
                    </Typography>
                  </Box>
                )}

                {latestEval.aiRecommendations.improvementAreas && latestEval.aiRecommendations.improvementAreas.length > 0 && (
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#5c6b73', display: 'block', mb: 0.5 }}>
                      WEAK AREAS
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={1}>
                      {latestEval.aiRecommendations.improvementAreas.slice(0, 3).map((area, idx) => (
                        <Chip key={idx} label={area} size="small" sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#1e3d59', bgcolor: 'rgba(30, 61, 89, 0.05)' }} />
                      ))}
                    </Box>
                  </Box>
                )}

                <Button 
                  variant="contained" 
                  size="small" 
                  component={RouterLink}
                  to="/student/ai-suggestions"
                  sx={{ 
                    backgroundColor: '#ff9100', 
                    color: '#fff', 
                    fontWeight: 800, 
                    borderRadius: 2,
                    py: 1,
                    px: 2.5,
                    mt: 1,
                    alignSelf: 'flex-start',
                    boxShadow: '0 4px 12px rgba(255, 145, 0, 0.2)',
                    '&:hover': { 
                      backgroundColor: '#e07e00',
                      boxShadow: '0 6px 16px rgba(255, 145, 0, 0.3)'
                    } 
                  }}
                >
                  View Full Study Plan & Resources
                </Button>
              </Box>
            ) : (
              <Box 
                sx={{ 
                  p: 3, 
                  background: 'linear-gradient(135deg, rgba(30, 61, 89, 0.05) 0%, rgba(255, 145, 0, 0.05) 100%)', 
                  borderRadius: 3.5, 
                  border: '1px solid rgba(255, 145, 0, 0.08)',
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  flexWrap: 'wrap'
                }}
              >
                <Box sx={{ flex: 1, minWidth: 200 }}>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                    <AutoAwesomeIcon sx={{ color: '#ff9100', fontSize: 16 }} /> Unlock Study Recommendations
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 500, lineHeight: 1.4, display: 'block' }}>
                    Analyze your performance trends and create custom study plans with AI.
                  </Typography>
                </Box>
                <Button 
                  variant="contained" 
                  size="small" 
                  component={RouterLink}
                  to="/student/ai-suggestions"
                  sx={{ 
                    backgroundColor: '#ff9100', 
                    color: '#fff', 
                    fontWeight: 800, 
                    borderRadius: 2,
                    py: 1,
                    px: 2.5,
                    boxShadow: '0 4px 12px rgba(255, 145, 0, 0.2)',
                    '&:hover': { 
                      backgroundColor: '#e07e00',
                      boxShadow: '0 6px 16px rgba(255, 145, 0, 0.3)'
                    } 
                  }}
                >
                  Go AI
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Dialog for Task Details */}
      <Dialog 
        open={open} 
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, p: 1 }
        }}
      >
        {selectedTask && (
          <>
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                Task Details
              </Typography>
              <IconButton onClick={handleClose} size="small" sx={{ color: '#5c6b73' }}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'rgba(30, 61, 89, 0.08)', py: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 850, color: '#1e3d59', mb: 2 }}>
                {selectedTask.title}
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                <Chip 
                  label={selectedTask.difficulty || 'medium'} 
                  color={getDifficultyColor(selectedTask.difficulty)}
                  size="small"
                  sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '0.65rem', height: 20 }}
                />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#5c6b73' }}>
                  <DateRangeIcon sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Due: {selectedTask.deadline ? new Date(selectedTask.deadline).toLocaleDateString() : 'No deadline'}
                  </Typography>
                </Box>
                {selectedTask.createdBy?.name && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#1e3d59' }}>
                    <PersonIcon sx={{ fontSize: 16, color: '#ff9100' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      Assigned by: {selectedTask.createdBy.name}
                    </Typography>
                  </Box>
                )}
              </Box>

              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.75rem' }}>
                Description & Rubric
              </Typography>
              <Typography variant="body2" sx={{ color: '#5c6b73', lineHeight: 1.6, whiteSpace: 'pre-line', fontSize: '0.9rem', mb: 2 }}>
                {selectedTask.description || 'No description provided.'}
              </Typography>

              {selectedTask.attachmentUrl && (
                <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid rgba(30, 61, 89, 0.06)' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1.2, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '0.75rem' }}>
                    Reference Material / Documents
                  </Typography>
                  <Button 
                    href={selectedTask.attachmentUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${selectedTask.attachmentUrl}` : selectedTask.attachmentUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    variant="outlined"
                    color="secondary"
                    size="small"
                    sx={{ 
                      borderRadius: 2, 
                      fontWeight: 800, 
                      borderColor: '#ff9100', 
                      color: '#ff9100',
                      textTransform: 'none',
                      px: 2,
                      '&:hover': {
                        borderColor: '#e07e00',
                        backgroundColor: 'rgba(255, 145, 0, 0.04)'
                      }
                    }}
                  >
                    View Attached Document
                  </Button>
                </Box>
              )}
            </DialogContent>
            <DialogActions sx={{ p: 2, display: 'flex', gap: 1.5 }}>
              <Button onClick={handleClose} variant="outlined" sx={{ borderRadius: 2.5, fontWeight: 700, px: 3 }}>
                Close
              </Button>
              <Button 
                variant="contained" 
                color="secondary" 
                component={RouterLink} 
                to={`/student/submissions/upload?taskId=${selectedTask._id}`}
                onClick={handleClose}
                sx={{ 
                  borderRadius: 2.5,
                  backgroundColor: '#ff9100', 
                  color: '#fff', 
                  fontWeight: 800,
                  px: 3,
                  boxShadow: '0 4px 12px rgba(255, 145, 0, 0.2)',
                  '&:hover': { backgroundColor: '#e07e00' }
                }}
              >
                Submit Work
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}
