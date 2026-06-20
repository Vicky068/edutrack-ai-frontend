import React, { useEffect, useState } from 'react'
import { 
  Box, 
  Button, 
  TextField, 
  Typography, 
  Paper, 
  Grid, 
  Divider, 
  CircularProgress,
  Alert,
  Chip,
  Stack
} from '@mui/material'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { fetchStudentTaskDetail } from '../../api/tasks'
import { submitAssignment } from '../../api/submissions'
import AssignmentIcon from '@mui/icons-material/Assignment'
import DateRangeIcon from '@mui/icons-material/DateRange'
import PersonIcon from '@mui/icons-material/Person'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import LinkIcon from '@mui/icons-material/Link'

export default function UploadAssignment() {
  const [searchParams] = useSearchParams()
  const taskId = searchParams.get('taskId')
  const navigate = useNavigate()

  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [remarks, setRemarks] = useState('')
  const [projectLink, setProjectLink] = useState('')
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!taskId) {
      setError('No Task ID provided. Please select a task from your dashboard.')
      setLoading(false)
      return
    }

    const loadTask = async () => {
      try {
        const res = await fetchStudentTaskDetail(taskId)
        setTask(res.data.task)
      } catch (err) {
        console.error(err)
        setError('Failed to load task details. You might not have access to this task.')
      } finally {
        setLoading(false)
      }
    }

    loadTask()
  }, [taskId])

  const getDifficultyColor = (diff) => {
    if (diff === 'easy') return 'success'
    if (diff === 'medium') return 'warning'
    if (diff === 'hard') return 'error'
    return 'default'
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!file && !projectLink.trim()) {
      setError('Please upload a file or provide a project link to submit.')
      return
    }

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('taskId', taskId)
      formData.append('remarks', remarks)
      if (file) {
        formData.append('file', file)
      }
      if (projectLink.trim()) {
        formData.append('projectLink', projectLink.trim())
      }

      await submitAssignment(formData)
      navigate('/student/submissions')
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || 'Failed to submit work. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="secondary" />
      </Box>
    )
  }

  if (error && !task) {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
        <Alert severity="error" sx={{ borderRadius: 3, fontWeight: 600 }}>{error}</Alert>
        <Button variant="contained" color="primary" onClick={() => navigate('/student/tasks')} sx={{ mt: 3, borderRadius: 2 }}>
          Back to Tasks
        </Button>
      </Box>
    )
  }

  return (
    <Box sx={{ maxWidth: 850, mx: 'auto', py: 2 }} className="animate-fade-in">
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>
        Submit Assignment
      </Typography>
      <Typography variant="body2" sx={{ color: '#5c6b73', mb: 4, fontWeight: 500 }}>
        Review the guidelines and upload your project files or provide external code repositories links below.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3, fontWeight: 600 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Task Guidelines Column */}
        <Grid item xs={12} md={5}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              border: '1px solid rgba(30, 61, 89, 0.08)', 
              borderRadius: 4, 
              backgroundColor: '#f8f9fa',
              height: '100%'
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ff9100', textTransform: 'uppercase', mb: 1.5, letterSpacing: '0.5px', fontSize: '0.7rem' }}>
              Assignment Guidelines
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 850, color: '#1e3d59', mb: 2 }}>
              {task.title}
            </Typography>

            <Stack spacing={1.5} sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Chip 
                  label={task.difficulty || 'medium'} 
                  color={getDifficultyColor(task.difficulty)}
                  size="small"
                  sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '0.65rem', height: 20 }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#5c6b73' }}>
                <DateRangeIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontWeight: 650, fontSize: '0.85rem' }}>
                  Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#1e3d59' }}>
                <PersonIcon sx={{ fontSize: 18, color: '#ff9100' }} />
                <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                  Mentor: {task.createdBy?.name || 'Mentor'}
                </Typography>
              </Box>
            </Stack>

            <Divider sx={{ my: 2, borderColor: 'rgba(30, 61, 89, 0.06)' }} />

            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Instructions & Description
            </Typography>
            <Typography variant="body2" sx={{ color: '#5c6b73', lineHeight: 1.6, fontSize: '0.85rem', whiteSpace: 'pre-line' }}>
              {task.description || 'No description provided.'}
            </Typography>

            {task.attachmentUrl && (
              <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid rgba(30, 61, 89, 0.06)' }}>
                <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, display: 'block', mb: 1 }}>
                  ATTACHED MATERIAL:
                </Typography>
                <Button 
                  href={task.attachmentUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${task.attachmentUrl}` : task.attachmentUrl} 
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
                    fontSize: '0.75rem',
                    '&:hover': {
                      borderColor: '#e07e00',
                      backgroundColor: 'rgba(255, 145, 0, 0.04)'
                    }
                  }}
                >
                  Download Guide Document
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Submission Form Column */}
        <Grid item xs={12} md={7}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4, 
              border: '1px solid rgba(30, 61, 89, 0.08)', 
              borderRadius: 4, 
              boxShadow: '0 8px 30px rgba(30, 61, 89, 0.02)'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 3 }}>
              Your Submission
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              {/* Option 1: File Upload */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1, fontSize: '0.8rem' }}>
                  Option 1: Upload File (e.g. Zip, PDF, Docx)
                </Typography>
                <Paper 
                  variant="outlined" 
                  sx={{ 
                    p: 3, 
                    textAlign: 'center', 
                    cursor: 'pointer', 
                    borderRadius: 3, 
                    borderColor: file ? '#ff9100' : 'rgba(30, 61, 89, 0.15)',
                    backgroundColor: file ? 'rgba(255, 145, 0, 0.01)' : 'transparent',
                    borderStyle: 'dashed',
                    position: 'relative',
                    '&:hover': {
                      borderColor: '#ff9100'
                    }
                  }}
                >
                  <input 
                    type="file" 
                    onChange={handleFileChange} 
                    style={{ 
                      position: 'absolute', 
                      top: 0, 
                      left: 0, 
                      width: '100%', 
                      height: '100%', 
                      opacity: 0, 
                      cursor: 'pointer' 
                    }} 
                  />
                  <CloudUploadIcon sx={{ fontSize: 36, color: file ? '#ff9100' : '#5c6b73', mb: 1 }} />
                  {file ? (
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e3d59' }}>
                        Selected file: {file.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#5c6b73' }}>
                        Click or drag to replace ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                      </Typography>
                    </Box>
                  ) : (
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#5c6b73' }}>
                        Drag & drop a file here, or click to browse
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#a0aab2' }}>
                        Maximum size: 10MB
                      </Typography>
                    </Box>
                  )}
                </Paper>
              </Box>

              {/* Option 2: Project Link */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1, fontSize: '0.8rem' }}>
                  Option 2: Provide Project Link (e.g. GitHub repo, Vercel preview)
                </Typography>
                <TextField 
                  fullWidth 
                  variant="outlined" 
                  placeholder="https://github.com/yourusername/project-repo" 
                  value={projectLink}
                  onChange={(e) => setProjectLink(e.target.value)}
                  InputProps={{
                    startAdornment: <LinkIcon sx={{ color: '#5c6b73', mr: 1 }} />
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3
                    }
                  }}
                />
              </Box>

              <Divider sx={{ my: 3, borderColor: 'rgba(30, 61, 89, 0.06)' }} />

              {/* Remarks / Comments */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1, fontSize: '0.8rem' }}>
                  Remarks / Notes for the Evaluator
                </Typography>
                <TextField 
                  fullWidth 
                  multiline 
                  rows={3} 
                  variant="outlined" 
                  placeholder="Leave any comments about your solution, setup instructions, etc." 
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3
                    }
                  }}
                />
              </Box>

              {/* Submit Buttons */}
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <Button 
                  variant="outlined" 
                  onClick={() => navigate('/student/tasks')}
                  sx={{ borderRadius: 2.5, fontWeight: 700 }}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="secondary"
                  disabled={submitting}
                  sx={{ 
                    borderRadius: 2.5,
                    backgroundColor: '#ff9100', 
                    color: '#fff', 
                    fontWeight: 800,
                    px: 4,
                    boxShadow: '0 4px 12px rgba(255, 145, 0, 0.2)',
                    '&:hover': { backgroundColor: '#e07e00' }
                  }}
                >
                  {submitting ? <CircularProgress size={24} color="inherit" /> : 'Submit Assignment'}
                </Button>
              </Stack>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
