import React, { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Grid, 
  Button, 
  Chip, 
  CircularProgress, 
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton
} from '@mui/material'
import { fetchStudentTasks } from '../../api/tasks'
import AssignmentIcon from '@mui/icons-material/Assignment'
import DateRangeIcon from '@mui/icons-material/DateRange'
import PersonIcon from '@mui/icons-material/Person'
import CloseIcon from '@mui/icons-material/Close'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTask, setSelectedTask] = useState(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchStudentTasks()
        setTasks(res.data.tasks || [])
      } catch (err) {
        console.error(err)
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

  return (
    <Box className="animate-fade-in">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>Assigned Tasks</Typography>
        <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
          Below are the tasks and challenges currently assigned to you by your mentors. Click any task to view description details.
        </Typography>
      </Box>

      {tasks.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: 'center', border: '1px dashed rgba(30, 61, 89, 0.15)', borderRadius: 4 }}>
          <AssignmentIcon sx={{ fontSize: 60, color: 'rgba(30, 61, 89, 0.1)', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>All caught up!</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>No tasks assigned to you at the moment.</Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {tasks.map((task) => (
            <Grid item xs={12} sm={6} key={task._id}>
              <Card 
                elevation={0}
                onClick={() => handleOpenDetails(task)}
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  border: '1px solid rgba(30, 61, 89, 0.08)',
                  borderRadius: 4,
                  cursor: 'pointer',
                  boxShadow: '0 8px 30px rgba(30, 61, 89, 0.02)',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0px 12px 24px rgba(30, 61, 89, 0.06)',
                    borderColor: 'rgba(255, 145, 0, 0.35)'
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Chip 
                      label={task.difficulty || 'medium'} 
                      color={getDifficultyColor(task.difficulty)}
                      size="small"
                      sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '0.65rem', height: 20 }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#5c6b73' }}>
                      <DateRangeIcon sx={{ fontSize: 16 }} />
                      <Typography variant="caption" sx={{ fontWeight: 650 }}>
                        Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1.5 }}>
                    {task.title}
                  </Typography>

                  <Typography variant="body2" sx={{ color: '#5c6b73', mb: 3, lineHeight: 1.6, fontSize: '0.85rem' }} noWrap>
                    {task.description || 'No description provided.'}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', pt: 2, borderTop: '1px solid rgba(30, 61, 89, 0.06)' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#1e3d59' }}>
                      <PersonIcon sx={{ fontSize: 18, color: '#ff9100' }} />
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                        By: {task.createdBy?.name || 'Mentor'}
                      </Typography>
                    </Box>
                    
                    <Button 
                      variant="contained" 
                      color="secondary" 
                      component={RouterLink} 
                      to={`/student/submissions/upload?taskId=${task._id}`}
                      onClick={(e) => e.stopPropagation()}
                      sx={{ 
                        backgroundColor: '#ff9100', 
                        color: '#fff', 
                        fontWeight: 800,
                        borderRadius: 2,
                        py: 0.5,
                        px: 2,
                        boxShadow: '0 2px 8px rgba(255, 145, 0, 0.15)',
                        '&:hover': { 
                          backgroundColor: '#e07e00',
                          boxShadow: '0 4px 12px rgba(255, 145, 0, 0.3)'
                        }
                      }}
                    >
                      Submit Work
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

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
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#1e3d59' }}>
                  <PersonIcon sx={{ fontSize: 16, color: '#ff9100' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Assigned by: {selectedTask.createdBy?.name || 'Mentor'}
                  </Typography>
                </Box>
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
