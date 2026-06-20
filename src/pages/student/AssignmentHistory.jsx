import React, { useEffect, useState } from 'react'
import { 
  Box, 
  Paper, 
  Typography, 
  Grid, 
  Chip, 
  Button, 
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Stack,
  Alert
} from '@mui/material'
import { fetchMySubmissions } from '../../api/submissions'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import AttachmentIcon from '@mui/icons-material/Attachment'
import LinkIcon from '@mui/icons-material/Link'
import DateRangeIcon from '@mui/icons-material/DateRange'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'

export default function AssignmentHistory() {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const loadSubmissions = async () => {
    try {
      const res = await fetchMySubmissions()
      setSubmissions(res.data.submissions || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSubmissions()
  }, [])

  const getStatusChip = (evaluation) => {
    if (!evaluation) {
      return (
        <Chip 
          icon={<HourglassEmptyIcon sx={{ fontSize: '14px !important' }} />}
          label="Submitted (Awaiting Review)" 
          sx={{ 
            backgroundColor: 'rgba(30, 61, 89, 0.05)', 
            color: '#1e3d59', 
            fontWeight: 800,
            fontSize: '0.75rem',
            border: '1px solid rgba(30, 61, 89, 0.1)'
          }} 
          size="small"
        />
      )
    }

    const status = evaluation.status || 'submitted'
    if (status === 'approved') {
      return (
        <Chip 
          icon={<CheckCircleOutlineIcon sx={{ fontSize: '14px !important' }} />}
          label="Approved / Evaluated" 
          color="success"
          sx={{ fontWeight: 800, fontSize: '0.75rem' }} 
          size="small"
        />
      )
    }

    if (status === 'rejected') {
      return (
        <Chip 
          icon={<ErrorOutlineIcon sx={{ fontSize: '14px !important' }} />}
          label="Rejected" 
          color="error"
          sx={{ fontWeight: 800, fontSize: '0.75rem' }} 
          size="small"
        />
      )
    }

    return (
      <Chip 
        icon={<HourglassEmptyIcon sx={{ fontSize: '14px !important' }} />}
        label="Pending Evaluation" 
        color="warning"
        sx={{ fontWeight: 800, fontSize: '0.75rem' }} 
        size="small"
      />
    )
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="secondary" />
      </Box>
    )
  }

  return (
    <Box className="animate-fade-in" sx={{ maxWidth: 900, mx: 'auto', py: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>
          Submission History
        </Typography>
        <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
          View details of your submitted coursework, check evaluation status, grades, and read evaluator reviews.
        </Typography>
      </Box>

      {submissions.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: 'center', border: '1px dashed rgba(30, 61, 89, 0.15)', borderRadius: 4 }}>
          <AttachmentIcon sx={{ fontSize: 60, color: 'rgba(30, 61, 89, 0.1)', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>No Submissions Yet</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73', mb: 3 }}>You have not submitted work for any tasks yet.</Typography>
          <Button variant="contained" color="secondary" onClick={() => navigate('/student/tasks')} sx={{ borderRadius: 2.5, fontWeight: 700 }}>
            Browse Tasks
          </Button>
        </Paper>
      ) : (
        <Box>
          {submissions.map((sub) => {
            const hasEvaluation = !!sub.evaluation
            const evaluation = sub.evaluation
            
            return (
              <Accordion 
                key={sub._id}
                elevation={0}
                sx={{ 
                  mb: 2, 
                  border: '1px solid rgba(30, 61, 89, 0.08)',
                  borderRadius: '16px !important',
                  boxShadow: '0 4px 20px rgba(30, 61, 89, 0.02)',
                  overflow: 'hidden',
                  '&:before': { display: 'none' },
                  '&.Mui-expanded': {
                    borderColor: 'rgba(255, 145, 0, 0.25)',
                    boxShadow: '0 8px 30px rgba(30, 61, 89, 0.05)'
                  }
                }}
              >
                <AccordionSummary 
                  expandIcon={<ExpandMoreIcon sx={{ color: '#1e3d59' }} />}
                  sx={{ 
                    px: 3, 
                    py: 1, 
                    backgroundColor: '#fff',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(30, 61, 89, 0.01)'
                    }
                  }}
                >
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={5}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                        {sub.taskId?.title || 'Untitled Task'}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <DateRangeIcon sx={{ fontSize: 16, color: '#5c6b73' }} />
                      <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 600 }}>
                        {new Date(sub.submittedAt).toLocaleDateString()} at {new Date(sub.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={3} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
                      {getStatusChip(evaluation)}
                    </Grid>
                  </Grid>
                </AccordionSummary>

                <AccordionDetails sx={{ px: 3, pb: 3, pt: 1 }}>
                  <Divider sx={{ mb: 2.5, borderColor: 'rgba(30, 61, 89, 0.06)' }} />
                  
                  <Grid container spacing={4}>
                    {/* Left Column: Submission Details */}
                    <Grid item xs={12} md={6}>
                      <Typography variant="caption" sx={{ color: '#ff9100', fontWeight: 800, textTransform: 'uppercase', display: 'block', mb: 1, letterSpacing: '0.5px' }}>
                        Your Submission Content
                      </Typography>

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e3d59', mb: 0.5 }}>
                          Remarks / Notes:
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#5c6b73', fontStyle: 'italic', pl: 1, borderLeft: '2px solid rgba(255, 145, 0, 0.4)' }}>
                          "{sub.remarks || 'No remarks provided.'}"
                        </Typography>
                      </Box>

                      <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
                        {sub.fileUrl && (
                          <Button 
                            variant="outlined" 
                            color="primary"
                            size="small"
                            href={sub.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${sub.fileUrl}` : sub.fileUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            startIcon={<AttachmentIcon />}
                            sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none', px: 2 }}
                          >
                            View Submitted File
                          </Button>
                        )}
                        {sub.projectLink && (
                          <Button 
                            variant="outlined" 
                            color="secondary"
                            size="small"
                            href={sub.projectLink} 
                            target="_blank" 
                            rel="noreferrer"
                            startIcon={<LinkIcon />}
                            sx={{ 
                              borderRadius: 2, 
                              fontWeight: 700, 
                              textTransform: 'none', 
                              px: 2,
                              color: '#ff9100',
                              borderColor: '#ff9100',
                              '&:hover': {
                                borderColor: '#e07e00',
                                backgroundColor: 'rgba(255, 145, 0, 0.04)'
                              }
                            }}
                          >
                            View Project Link
                          </Button>
                        )}
                      </Stack>
                    </Grid>

                    {/* Right Column: Evaluator Feedback */}
                    <Grid item xs={12} md={6}>
                      <Typography variant="caption" sx={{ color: '#ff9100', fontWeight: 800, textTransform: 'uppercase', display: 'block', mb: 1, letterSpacing: '0.5px' }}>
                        Evaluator Review
                      </Typography>

                      {!hasEvaluation ? (
                        <Alert severity="info" sx={{ borderRadius: 3, mt: 1 }}>
                          This submission has not been evaluated yet. When the reviewer reviews it, your grades and feedback comments will appear here.
                        </Alert>
                      ) : (
                        <Box sx={{ p: 2, backgroundColor: '#f8f9fa', borderRadius: 3, border: '1px solid rgba(30, 61, 89, 0.04)' }}>
                          <Grid container spacing={2} sx={{ mb: 2 }}>
                            <Grid item xs={6}>
                              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700 }}>MARKS</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 850, color: '#1e3d59' }}>{evaluation.marks}%</Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700 }}>GRADE</Typography>
                              <Typography variant="h6" sx={{ fontWeight: 850, color: '#ff9100' }}>{evaluation.grade || '-'}</Typography>
                            </Grid>
                          </Grid>

                          <Box sx={{ mb: 2 }}>
                            <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, display: 'block' }}>FEEDBACK COMMENTS</Typography>
                            <Typography variant="body2" sx={{ color: '#1e3d59', fontWeight: 550, mt: 0.5 }}>
                              {evaluation.feedback || 'No comments provided.'}
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, pt: 1.5, borderTop: '1px solid rgba(30, 61, 89, 0.06)' }}>
                            <Typography variant="caption" sx={{ color: '#5c6b73' }}>
                              Reviewed by: <strong style={{ color: '#1e3d59' }}>{evaluation.evaluatorId?.name || 'Evaluator'}</strong>
                            </Typography>
                            
                            {evaluation.aiRecommendations && (
                              <Button
                                component={RouterLink}
                                to="/student/ai-suggestions"
                                variant="contained"
                                color="secondary"
                                size="small"
                                startIcon={<AutoAwesomeIcon />}
                                sx={{ 
                                  borderRadius: 2, 
                                  fontWeight: 800, 
                                  fontSize: '0.75rem',
                                  textTransform: 'none',
                                  backgroundColor: '#ff9100',
                                  color: '#fff',
                                  '&:hover': {
                                    backgroundColor: '#e07e00'
                                  }
                                }}
                              >
                                View AI Study Plan
                              </Button>
                            )}
                          </Box>
                        </Box>
                      )}
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            )
          })}
        </Box>
      )}
    </Box>
  )
}
