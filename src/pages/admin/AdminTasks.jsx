import React, { useEffect, useState } from 'react'
import { 
  Box, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Chip, 
  CircularProgress, 
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  List,
  ListItem,
  ListItemText,
  Grid
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { fetchAdminTasks } from '../../api/admin'
import AssignmentIcon from '@mui/icons-material/Assignment'

export default function AdminTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTask, setSelectedTask] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminTasks()
        setTasks(res.data.tasks || [])
      } catch (err) {
        console.error('Failed to load tasks', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleRowClick = (task) => {
    setSelectedTask(task)
    setDialogOpen(true)
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="secondary" />
      </Box>
    )
  }

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>All Portal Tasks</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>
            Overview of all educational assignments created by mentors across the platform. Click on a task to view details.
          </Typography>
        </Box>
        <Button 
          variant="outlined" 
          component={RouterLink} 
          to="/"
          sx={{ 
            borderColor: '#1e3d59', 
            color: '#1e3d59', 
            fontWeight: 700,
            '&:hover': { borderColor: '#ff9100', color: '#ff9100' }
          }}
        >
          Go to Homepage
        </Button>
      </Box>

      <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <AssignmentIcon sx={{ color: '#ff9100' }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>Tasks List</Typography>
        </Box>

        {tasks.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73' }}>
            No tasks found in the database.
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Task Title</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Created By</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Difficulty</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Assigned Students</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Due Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tasks.map((t) => (
                  <TableRow 
                    key={t._id} 
                    onClick={() => handleRowClick(t)}
                    sx={{ 
                      cursor: 'pointer',
                      transition: '0.2s',
                      '&:hover': { backgroundColor: 'rgba(30, 61, 89, 0.03)' }
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600, color: '#1e3d59' }}>{t.title}</TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>
                      {t.createdBy?.name || 'System'}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={t.difficulty} 
                        size="small" 
                        color={t.difficulty === 'hard' ? 'error' : t.difficulty === 'medium' ? 'warning' : 'default'} 
                        sx={{ textTransform: 'capitalize', height: 20, fontSize: '0.7rem' }} 
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>
                      {t.assignedStudents?.length || 0} students
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>
                      {t.deadline ? new Date(t.deadline).toLocaleDateString() : 'No Limit'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Task Details Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Task Details
          {selectedTask && (
            <Chip 
              label={selectedTask.difficulty} 
              size="small" 
              color={selectedTask.difficulty === 'hard' ? 'error' : selectedTask.difficulty === 'medium' ? 'warning' : 'default'} 
              sx={{ textTransform: 'capitalize', fontWeight: 600 }}
            />
          )}
        </DialogTitle>
        <DialogContent dividers>
          {selectedTask && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Title</Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: '#1e3d59' }}>{selectedTask.title}</Typography>
              </Box>
              
              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Description</Typography>
                <Typography variant="body2" sx={{ color: '#5c6b73', whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                  {selectedTask.description || 'No description provided.'}
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Created By</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3d59' }}>{selectedTask.createdBy?.name || 'System'}</Typography>
                  <Typography variant="caption" color="textSecondary">{selectedTask.createdBy?.email}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Deadline</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3d59' }}>
                    {selectedTask.deadline ? new Date(selectedTask.deadline).toLocaleString() : 'No Limit'}
                  </Typography>
                </Grid>
              </Grid>

              <Divider sx={{ my: 1 }} />

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>
                  Assigned Students ({selectedTask.assignedStudents?.length || 0})
                </Typography>
                {selectedTask.assignedStudents?.length === 0 ? (
                  <Typography variant="body2" color="textSecondary">No students assigned.</Typography>
                ) : (
                  <Box sx={{ maxHeight: 150, overflowY: 'auto', border: '1px solid #eef2f6', borderRadius: 2, p: 1 }}>
                    <List dense>
                      {selectedTask.assignedStudents?.map((student, i) => (
                        <ListItem key={i} disableGutters>
                          <ListItemText 
                            primary={student.name} 
                            secondary={student.email}
                            primaryTypographyProps={{ variant: 'body2', sx: { fontWeight: 600, color: '#1e3d59' } }}
                            secondaryTypographyProps={{ variant: 'caption' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                )}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} sx={{ fontWeight: 700, color: '#ff9100' }}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
