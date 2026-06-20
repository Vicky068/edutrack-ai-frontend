import React, { useEffect, useState } from 'react'
import { 
  Box, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Typography, 
  CircularProgress, 
  TextField,
  Collapse,
  IconButton,
  Chip,
  LinearProgress,
  Grid,
  Divider,
  Button
} from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import AttachFileIcon from '@mui/icons-material/AttachFile'
import LinkIcon from '@mui/icons-material/Link'

import { fetchStudentsForAssignment, fetchStudentPerformanceDetail } from '../../api/tasks'
import { fetchMentorPerformance } from '../../api/analytics'

function StudentRow({ student, perf }) {
  const [open, setOpen] = useState(false)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const handleToggle = async () => {
    setOpen(!open)
    if (!open && !loaded) {
      setLoading(true)
      try {
        const res = await fetchStudentPerformanceDetail(student._id)
        setTasks(res.data.tasks || [])
        setLoaded(true)
      } catch (err) {
        console.error('Failed to fetch tasks detail', err)
      } finally {
        setLoading(false)
      }
    }
  }

  // Calculate metrics for progress bar
  const totalTasksCount = tasks.length
  const completedTasksCount = tasks.filter(t => t.status === 'approved').length
  const completionPercentage = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0

  return (
    <>
      <TableRow hover onClick={handleToggle} sx={{ cursor: 'pointer', '& > *': { borderBottom: 'unset' } }}>
        <TableCell width="60px" align="center">
          <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleToggle(); }} color="primary">
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell 
          sx={{ 
            fontWeight: 600, 
            color: '#1e3d59', 
            transition: 'all 0.2s ease-in-out',
            '&:hover': { 
              color: '#ff9100', 
              textDecoration: 'underline' 
            } 
          }}
        >
          {student.name}
        </TableCell>
        <TableCell>{student.email}</TableCell>
        <TableCell align="right">{perf ? perf.totalEvaluations : 0}</TableCell>
        <TableCell align="right" sx={{ fontWeight: 700, color: perf?.avgMarks ? '#ff9100' : 'text.secondary' }}>
          {perf?.avgMarks ? `${perf.avgMarks.toFixed(1)}%` : 'N/A'}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 2, padding: 3, backgroundColor: 'rgba(30, 61, 89, 0.02)', borderRadius: 3, border: '1px solid rgba(30, 61, 89, 0.05)' }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
                <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 700, color: 'primary.main' }}>
                  Task Completion Breakdown
                </Typography>
                {loaded && totalTasksCount > 0 && (
                  <Box display="flex" alignItems="center" gap={2} sx={{ width: '100%', maxWidth: '320px' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', whiteSpace: 'nowrap' }}>
                      Approved: {completedTasksCount}/{totalTasksCount}
                    </Typography>
                    <Box sx={{ width: '100%' }}>
                      <LinearProgress 
                        variant="determinate" 
                        value={completionPercentage} 
                        color="secondary" 
                        sx={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(255, 145, 0, 0.15)' }} 
                      />
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.main', minWidth: '40px', textAlign: 'right' }}>
                      {completionPercentage}%
                    </Typography>
                  </Box>
                )}
              </Box>

              {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" py={4}>
                  <CircularProgress size={24} color="secondary" />
                  <Typography variant="body2" sx={{ ml: 2, color: 'text.secondary' }}>Loading task records...</Typography>
                </Box>
              ) : !loaded ? (
                <Typography variant="body2" color="error">Failed to load task records.</Typography>
              ) : tasks.length === 0 ? (
                <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic', py: 1 }}>
                  No tasks assigned to this student yet.
                </Typography>
              ) : (
                <Table size="small">
                  <TableHead sx={{ backgroundColor: 'transparent' }}>
                    <TableRow>
                      <TableCell sx={{ pl: 0, fontWeight: 700, textTransform: 'none', color: 'text.secondary', fontSize: '0.8rem' }}>Task</TableCell>
                      <TableCell sx={{ fontWeight: 700, textTransform: 'none', color: 'text.secondary', fontSize: '0.8rem' }}>Difficulty</TableCell>
                      <TableCell sx={{ fontWeight: 700, textTransform: 'none', color: 'text.secondary', fontSize: '0.8rem' }}>Deadline</TableCell>
                      <TableCell sx={{ fontWeight: 700, textTransform: 'none', color: 'text.secondary', fontSize: '0.8rem' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 700, textTransform: 'none', color: 'text.secondary', fontSize: '0.8rem' }} align="right">Marks</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tasks.map((task) => {
                      const isPastDue = task.deadline && new Date(task.deadline) < new Date() && task.status === 'Assigned'
                      
                      let statusText = task.status || 'Assigned'
                      let chipColor = { bg: 'rgba(92, 107, 115, 0.08)', color: '#5c6b73' }
                      
                      if (task.status === 'Evaluated') {
                        if (task.evaluationStatus === 'approved') {
                          statusText = 'Evaluated (Approved)'
                          chipColor = { bg: 'rgba(46, 125, 50, 0.1)', color: '#2e7d32' }
                        } else {
                          statusText = 'Evaluated (Rejected)'
                          chipColor = { bg: 'rgba(211, 47, 47, 0.1)', color: '#d32f2f' }
                        }
                      } else if (task.status === 'Pending Evaluation') {
                        statusText = 'Pending Evaluation'
                        chipColor = { bg: 'rgba(255, 145, 0, 0.15)', color: '#ff9100' }
                      } else if (task.status === 'Submitted') {
                        statusText = 'Submitted'
                        chipColor = { bg: 'rgba(2, 136, 209, 0.1)', color: '#0288d1' }
                      } else if (task.status === 'Assigned') {
                        statusText = 'Assigned'
                        chipColor = { bg: 'rgba(92, 107, 115, 0.08)', color: '#5c6b73' }
                      } else if (isPastDue) {
                        statusText = 'Overdue'
                        chipColor = { bg: 'rgba(211, 47, 47, 0.1)', color: '#d32f2f' }
                      }

                      let diffColor = '#5c6b73'
                      if (task.difficulty === 'easy') diffColor = '#2e7d32'
                      else if (task.difficulty === 'medium') diffColor = '#f57c00'
                      else if (task.difficulty === 'hard') diffColor = '#d32f2f'

                      return (
                        <React.Fragment key={task.taskId}>
                          <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                            <TableCell sx={{ pl: 0, fontWeight: 600, color: 'primary.main' }}>{task.title}</TableCell>
                            <TableCell>
                              <Chip 
                                label={task.difficulty} 
                                size="small" 
                                sx={{ 
                                  textTransform: 'capitalize', 
                                  height: 20, 
                                  fontWeight: 600, 
                                  fontSize: '0.75rem',
                                  color: diffColor, 
                                  backgroundColor: 'transparent',
                                  border: `1px solid ${diffColor}` 
                                }} 
                              />
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.8rem', color: isPastDue ? 'error.main' : 'text.primary' }}>
                              {task.deadline ? new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'No Deadline'}
                            </TableCell>
                            <TableCell>
                              <Chip 
                                label={statusText} 
                                size="small" 
                                sx={{ 
                                  height: 22, 
                                  fontWeight: 700, 
                                  fontSize: '0.75rem',
                                  backgroundColor: chipColor.bg, 
                                  color: chipColor.color 
                                }} 
                              />
                            </TableCell>
                            <TableCell align="right" sx={{ fontWeight: 700, color: task.marks !== null ? 'secondary.main' : 'text.secondary' }}>
                              {task.marks !== null ? `${task.marks}%` : '-'}
                            </TableCell>
                          </TableRow>
                          
                          {/* Details row: remarks, attachment, feedback */}
                          {(task.remarks || task.fileUrl || task.feedback) && (
                            <TableRow>
                              <TableCell colSpan={5} sx={{ pl: 0, pr: 0, py: 1 }}>
                                <Box sx={{ p: 2.5, backgroundColor: 'rgba(30, 61, 89, 0.01)', borderRadius: 2, borderLeft: '3px solid #ff9100', mb: 1 }}>
                                  <Grid container spacing={2}>
                                    {task.remarks && (
                                      <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', letterSpacing: '0.05em' }}>
                                          STUDENT SUBMISSION REMARKS
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.primary', mt: 0.5, fontStyle: 'italic' }}>
                                          "{task.remarks}"
                                        </Typography>
                                      </Grid>
                                    )}
                                    
                                    {task.fileUrl && (
                                      <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', letterSpacing: '0.05em', mb: 0.5 }}>
                                          SUBMISSION FILE ATTACHED
                                        </Typography>
                                        <Button
                                          size="small"
                                          variant="outlined"
                                          startIcon={<AttachFileIcon />}
                                          href={task.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${task.fileUrl}` : task.fileUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          sx={{ 
                                            py: 0.25, 
                                            px: 1, 
                                            borderRadius: '6px', 
                                            fontSize: '0.75rem',
                                            borderColor: 'primary.main',
                                            color: 'primary.main',
                                            '&:hover': {
                                              backgroundColor: 'rgba(30, 61, 89, 0.05)'
                                            }
                                          }}
                                        >
                                          Download Submission
                                        </Button>
                                      </Grid>
                                    )}

                                    {task.projectLink && (
                                      <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', letterSpacing: '0.05em', mb: 0.5 }}>
                                          PROJECT LINK
                                        </Typography>
                                        <Button
                                          size="small"
                                          variant="outlined"
                                          startIcon={<LinkIcon />}
                                          href={task.projectLink}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          sx={{ 
                                            py: 0.25, 
                                            px: 1, 
                                            borderRadius: '6px', 
                                            fontSize: '0.75rem',
                                            borderColor: '#ff9100',
                                            color: '#ff9100',
                                            '&:hover': {
                                              backgroundColor: 'rgba(255, 145, 0, 0.05)'
                                            }
                                          }}
                                        >
                                          Open Project Link
                                        </Button>
                                      </Grid>
                                    )}

                                    {task.feedback && (
                                      <Grid item xs={12}>
                                        <Divider sx={{ my: 1, borderColor: 'rgba(30, 61, 89, 0.05)' }} />
                                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', letterSpacing: '0.05em' }}>
                                          EVALUATOR FEEDBACK (Grade: {task.grade || 'N/A'})
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'primary.main', mt: 0.5, fontWeight: 500 }}>
                                          {task.feedback}
                                        </Typography>
                                      </Grid>
                                    )}
                                  </Grid>
                                </Box>
                              </TableCell>
                            </TableRow>
                          )}
                        </React.Fragment>
                      )
                    })}
                  </TableBody>
                </Table>
              )}
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  )
}

export default function StudentList() {
  const [students, setStudents] = useState([])
  const [performance, setPerformance] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [filteredStudents, setFilteredStudents] = useState([])

  const load = async () => {
    setLoading(true)
    try {
      // Fetch students list
      try {
        const resStudents = await fetchStudentsForAssignment()
        setStudents(resStudents.data.students || [])
        setFilteredStudents(resStudents.data.students || [])
      } catch (err) {
        console.error('Failed to fetch students list', err)
      }

      // Fetch performance metrics
      try {
        const resPerf = await fetchMentorPerformance()
        setPerformance(resPerf.data.performance || [])
      } catch (err) {
        console.error('Failed to fetch performance statistics', err)
        setPerformance([])
      }
    } catch (err) {
      console.error('Unexpected error loading student list', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (!query) {
      setFilteredStudents(students)
    } else {
      const re = new RegExp(query, 'i')
      setFilteredStudents(students.filter(s => re.test(s.name) || re.test(s.email)))
    }
  }, [query, students])

  const getStudentPerformance = (studentId) => {
    return performance.find(p => p._id === studentId)
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
            All Students
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            View student directory, emails, and active grades tracking.
          </Typography>
        </Box>
        <Box>
          <TextField 
            size="small" 
            placeholder="Search students..." 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
          />
        </Box>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" p={8}>
            <CircularProgress color="secondary" />
          </Box>
        ) : (
          <Table>
            <TableHead sx={{ backgroundColor: 'action.hover' }}>
              <TableRow>
                <TableCell width="60px"></TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Student Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Email Address</TableCell>
                <TableCell sx={{ fontWeight: 700 }} align="right">Evaluations Count</TableCell>
                <TableCell sx={{ fontWeight: 700 }} align="right">Avg Marks</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredStudents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                    No students found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredStudents.map((s) => {
                  const perf = getStudentPerformance(s._id)
                  return (
                    <StudentRow 
                      key={s._id} 
                      student={s} 
                      perf={perf} 
                    />
                  )
                })
              )}
            </TableBody>
          </Table>
        )}
      </TableContainer>
    </Box>
  )
}
