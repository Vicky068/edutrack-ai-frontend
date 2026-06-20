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
  Button, 
  Typography, 
  CircularProgress, 
  Chip, 
  Select, 
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Grid,
  Divider,
  Stack,
  Link
} from '@mui/material'
import { fetchEvaluations, submitEvaluation } from '../../api/evaluations'
import { useNavigate } from 'react-router-dom'
import CloseIcon from '@mui/icons-material/Close'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import LaunchIcon from '@mui/icons-material/Launch'
import AttachmentIcon from '@mui/icons-material/Attachment'
import LinkIcon from '@mui/icons-material/Link'
import DateRangeIcon from '@mui/icons-material/DateRange'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'

export default function EvaluationManagement() {
  const [evaluations, setEvaluations] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedEval, setSelectedEval] = useState(null)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetchEvaluations()
      setEvaluations(res.data.evaluations || [])
    } catch (err) {
      console.error('Failed to load evaluation history', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleStatusChange = async (evaluationId, submissionId, newStatus) => {
    try {
      const currentEval = evaluations.find(e => e._id === evaluationId)
      if (!currentEval) return

      const data = {
        marks: currentEval.marks,
        feedback: currentEval.feedback,
        grade: currentEval.grade,
        status: newStatus
      }

      await submitEvaluation(submissionId, data)
      setEvaluations(prev => prev.map(e => e._id === evaluationId ? { ...e, status: newStatus } : e))
      
      // Update selected modal details if open
      if (selectedEval && selectedEval._id === evaluationId) {
        setSelectedEval(prev => ({ ...prev, status: newStatus }))
      }
    } catch (err) {
      console.error('Failed to update status', err)
      alert('Failed to update evaluation status.')
    }
  }

  const handleOpenDetails = (ev) => {
    setSelectedEval(ev)
    setOpen(true)
  }

  const handleClose = () => {
    setSelectedEval(null)
    setOpen(false)
  }

  const getStatusChip = (status) => {
    if (status === 'approved') {
      return (
        <Chip 
          icon={<CheckCircleOutlineIcon sx={{ fontSize: '14px !important' }} />}
          label="Approved" 
          color="success" 
          size="small" 
          sx={{ fontWeight: 800, fontSize: '0.7rem' }} 
        />
      )
    }
    if (status === 'rejected') {
      return (
        <Chip 
          icon={<ErrorOutlineIcon sx={{ fontSize: '14px !important' }} />}
          label="Rejected" 
          color="error" 
          size="small" 
          sx={{ fontWeight: 800, fontSize: '0.7rem' }} 
        />
      )
    }
    return (
      <Chip 
        icon={<HourglassEmptyIcon sx={{ fontSize: '14px !important' }} />}
        label="Submitted" 
        color="warning" 
        size="small" 
        sx={{ fontWeight: 800, fontSize: '0.7rem' }} 
      />
    )
  }

  return (
    <Box className="animate-fade-in">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
            Evaluation History
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            View, audit, and inspect all graded student coursework records. Click any row to open full details.
          </Typography>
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
                <TableCell sx={{ fontWeight: 700 }}>Student Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Task Title</TableCell>
                <TableCell sx={{ fontWeight: 700 }} align="right">Marks Obtained</TableCell>
                <TableCell sx={{ fontWeight: 700 }} align="center">Grade</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Feedback Remarks</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Evaluation Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {evaluations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                    No evaluations found in history.
                  </TableCell>
                </TableRow>
              ) : (
                evaluations.map((ev) => {
                  const sub = ev.submissionId
                  const student = sub?.studentId
                  const task = sub?.taskId
                  return (
                    <TableRow 
                      key={ev._id} 
                      hover
                      onClick={() => handleOpenDetails(ev)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell sx={{ fontWeight: 600 }}>{student ? student.name : 'Unknown'}</TableCell>
                      <TableCell>{task ? task.title : 'Deleted Assignment'}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, color: ev.marks !== undefined ? 'secondary.main' : 'text.secondary' }}>
                        {ev.marks !== undefined ? `${ev.marks}%` : '-'}
                      </TableCell>
                      <TableCell align="center">
                        <Chip 
                          label={ev.grade || '-'} 
                          size="small" 
                          variant="outlined" 
                          sx={{ fontWeight: 800, fontSize: '0.75rem', color: 'primary.main', borderColor: 'rgba(30, 61, 89, 0.15)', height: 22 }} 
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: 'text.secondary', maxWidth: 220, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {ev.feedback || '-'}
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Select
                          value={ev.status || 'submitted'}
                          onChange={(e) => handleStatusChange(ev._id, sub?._id, e.target.value)}
                          disabled={!sub}
                          size="small"
                          sx={{
                            fontWeight: 800,
                            fontSize: '0.75rem',
                            textTransform: 'capitalize',
                            borderRadius: 2,
                            height: 30,
                            color: 
                              ev.status === 'approved' ? '#2e7d32' : 
                              ev.status === 'rejected' ? '#d32f2f' : 
                              'primary.main',
                            bgcolor: 
                              ev.status === 'approved' ? 'rgba(46, 125, 50, 0.08)' : 
                              ev.status === 'rejected' ? 'rgba(211, 47, 47, 0.08)' : 
                              'rgba(30, 61, 89, 0.05)',
                            '& .MuiOutlinedInput-notchedOutline': {
                              border: '1px solid rgba(0,0,0,0.03)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              border: '1px solid rgba(0,0,0,0.08)',
                            },
                            '& .MuiSelect-select': {
                              py: 0.5,
                              px: 1.5,
                              pr: '24px !important',
                            }
                          }}
                        >
                          <MenuItem value="submitted" sx={{ fontWeight: 800, textTransform: 'capitalize', color: '#1e3d59', fontSize: '0.75rem' }}>Submitted</MenuItem>
                          <MenuItem value="approved" sx={{ fontWeight: 800, textTransform: 'capitalize', color: '#2e7d32', fontSize: '0.75rem' }}>Approved</MenuItem>
                          <MenuItem value="rejected" sx={{ fontWeight: 800, textTransform: 'capitalize', color: '#d32f2f', fontSize: '0.75rem' }}>Rejected</MenuItem>
                        </Select>
                      </TableCell>
                      <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          onClick={() => navigate(`/evaluator/evaluations/${sub?._id}`)}
                          disabled={!sub}
                          sx={{ 
                            textTransform: 'none', 
                            fontWeight: 800, 
                            fontSize: '0.75rem', 
                            py: 0.5,
                            px: 1.5,
                            borderRadius: 2,
                            borderColor: 'rgba(30, 61, 89, 0.2)',
                            color: 'primary.main',
                            '&:hover': {
                              borderColor: '#ff9100',
                              color: '#ff9100',
                              backgroundColor: 'transparent'
                            }
                          }}
                        >
                          Re-evaluate
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* Details Dialog Modal */}
      <Dialog 
        open={open} 
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, p: 1 }
        }}
      >
        {selectedEval && (
          <>
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                Evaluation Details
              </Typography>
              <IconButton onClick={handleClose} size="small" sx={{ color: '#5c6b73' }}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'rgba(30, 61, 89, 0.08)', py: 3 }}>
              {/* Header Context */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 850, color: '#1e3d59', mb: 1 }}>
                  {selectedEval.submissionId?.taskId?.title || 'Deleted Assignment'}
                </Typography>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 600 }}>
                    Student: <strong style={{ color: '#1e3d59' }}>{selectedEval.submissionId?.studentId?.name || 'Unknown Student'}</strong> ({selectedEval.submissionId?.studentId?.email || '-'})
                  </Typography>
                </Stack>
              </Box>

              <Grid container spacing={3}>
                {/* Left side: Submission details */}
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ff9100', textTransform: 'uppercase', mb: 1.5, letterSpacing: '0.5px', fontSize: '0.75rem' }}>
                    Student Submission
                  </Typography>
                  <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, border: '1px solid rgba(30, 61, 89, 0.08)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#5c6b73', mb: 2 }}>
                      <DateRangeIcon sx={{ fontSize: 16 }} />
                      <Typography variant="caption" sx={{ fontWeight: 750 }}>
                        Submitted At: {new Date(selectedEval.submissionId?.submittedAt).toLocaleString()}
                      </Typography>
                    </Box>

                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e3d59', mb: 0.5 }}>
                      Remarks / Notes:
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#5c6b73', fontStyle: 'italic', pl: 1, borderLeft: '2px solid rgba(255, 145, 0, 0.4)', mb: 3 }}>
                      "{selectedEval.submissionId?.remarks || 'No remarks provided.'}"
                    </Typography>

                    <Box sx={{ mt: 'auto' }}>
                      <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, display: 'block', mb: 1.2 }}>
                        SUBMITTED MATERIAL:
                      </Typography>
                      <Stack direction="row" spacing={1.5}>
                        {selectedEval.submissionId?.fileUrl && (
                          <Button 
                            variant="outlined" 
                            color="primary"
                            size="small"
                            href={selectedEval.submissionId.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${selectedEval.submissionId.fileUrl}` : selectedEval.submissionId.fileUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            startIcon={<AttachmentIcon />}
                            sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none', px: 2, fontSize: '0.75rem' }}
                          >
                            Download File
                          </Button>
                        )}
                        {selectedEval.submissionId?.projectLink && (
                          <Button 
                            variant="outlined" 
                            color="secondary"
                            size="small"
                            href={selectedEval.submissionId.projectLink} 
                            target="_blank" 
                            rel="noreferrer"
                            startIcon={<LinkIcon />}
                            sx={{ 
                              borderRadius: 2, 
                              fontWeight: 700, 
                              textTransform: 'none', 
                              px: 2,
                              fontSize: '0.75rem',
                              color: '#ff9100',
                              borderColor: '#ff9100',
                              '&:hover': {
                                borderColor: '#e07e00',
                                backgroundColor: 'rgba(255, 145, 0, 0.04)'
                              }
                            }}
                          >
                            Open Link
                          </Button>
                        )}
                        {!selectedEval.submissionId?.fileUrl && !selectedEval.submissionId?.projectLink && (
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>No material attached.</Typography>
                        )}
                      </Stack>
                    </Box>
                  </Paper>
                </Grid>

                {/* Right side: Grading details */}
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ff9100', textTransform: 'uppercase', mb: 1.5, letterSpacing: '0.5px', fontSize: '0.75rem' }}>
                    Grading & Review
                  </Typography>
                  <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, border: '1px solid rgba(30, 61, 89, 0.08)', backgroundColor: '#f8f9fa' }}>
                    <Grid container spacing={2} sx={{ mb: 2 }}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700 }}>MARKS</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 850, color: '#1e3d59' }}>{selectedEval.marks}%</Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700 }}>GRADE</Typography>
                        <Typography variant="h5" sx={{ fontWeight: 850, color: '#ff9100' }}>{selectedEval.grade || '-'}</Typography>
                      </Grid>
                    </Grid>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, display: 'block' }}>EVALUATION STATUS</Typography>
                      <Box sx={{ mt: 0.5 }}>
                        {getStatusChip(selectedEval.status)}
                      </Box>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, display: 'block' }}>FEEDBACK COMMENTS</Typography>
                      <Typography variant="body2" sx={{ color: '#1e3d59', fontWeight: 550, mt: 0.5, lineHeight: 1.5 }}>
                        {selectedEval.feedback || 'No comments provided.'}
                      </Typography>
                    </Box>

                    <Box sx={{ pt: 1.5, borderTop: '1px solid rgba(30, 61, 89, 0.06)' }}>
                      <Typography variant="caption" sx={{ color: '#5c6b73' }}>
                        Reviewed At: <strong style={{ color: '#1e3d59' }}>{new Date(selectedEval.reviewedAt).toLocaleString()}</strong>
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>

              {/* AI Suggestions Details */}
              {selectedEval.aiRecommendations && (
                <Box 
                  sx={{ 
                    mt: 3, 
                    p: 3, 
                    background: 'linear-gradient(135deg, rgba(30, 61, 89, 0.03) 0%, rgba(255, 145, 0, 0.03) 100%)', 
                    borderRadius: 4, 
                    border: '1px solid rgba(30, 61, 89, 0.08)' 
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ff9100', display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <AutoAwesomeIcon sx={{ fontSize: 18 }} /> AI Recommendations Generated by Gemini
                  </Typography>
                  
                  {selectedEval.aiRecommendations.motivation && (
                    <Box sx={{ mb: 2.5, p: 2, bgcolor: '#ffffff', borderRadius: 2.5, borderLeft: '3px solid #ff9100', boxShadow: '0 2px 10px rgba(0,0,0,0.01)' }}>
                      <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#5c6b73', fontSize: '0.85rem' }}>
                        "{selectedEval.aiRecommendations.motivation}"
                      </Typography>
                    </Box>
                  )}

                  <Grid container spacing={3}>
                    {selectedEval.aiRecommendations.improvementAreas && selectedEval.aiRecommendations.improvementAreas.length > 0 && (
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#1e3d59', display: 'block', mb: 1.2, letterSpacing: '0.5px' }}>
                          IMPROVEMENT AREAS
                        </Typography>
                        <Box display="flex" flexWrap="wrap" gap={1}>
                          {selectedEval.aiRecommendations.improvementAreas.map((area, idx) => (
                            <Chip key={idx} label={area} size="small" sx={{ fontSize: '0.75rem', fontWeight: 650, color: '#1e3d59', bgcolor: 'rgba(30, 61, 89, 0.05)' }} />
                          ))}
                        </Box>
                      </Grid>
                    )}

                    {selectedEval.aiRecommendations.resources && selectedEval.aiRecommendations.resources.length > 0 && (
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#1e3d59', display: 'block', mb: 1.2, letterSpacing: '0.5px' }}>
                          RECOMMENDED LEARNING RESOURCES
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          {selectedEval.aiRecommendations.resources.map((resource, idx) => (
                            <Link 
                              key={idx} 
                              href={resource.url || '#'} 
                              target="_blank" 
                              rel="noreferrer" 
                              sx={{ 
                                color: '#1e3d59', 
                                fontWeight: 700, 
                                fontSize: '0.85rem', 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 0.5, 
                                textDecoration: 'none', 
                                '&:hover': { color: '#ff9100', textDecoration: 'underline' } 
                              }}
                            >
                              <LaunchIcon sx={{ fontSize: 13, color: '#ff9100' }} /> {resource.title}
                            </Link>
                          ))}
                        </Box>
                      </Grid>
                    )}
                  </Grid>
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
                onClick={() => {
                  handleClose()
                  navigate(`/evaluator/evaluations/${selectedEval.submissionId?._id}`)
                }}
                disabled={!selectedEval.submissionId?._id}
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
                Re-evaluate Coursework
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}
