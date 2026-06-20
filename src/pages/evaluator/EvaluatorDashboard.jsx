import React, { useEffect, useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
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
  Link,
  Collapse,
  IconButton,
  Select,
  MenuItem,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Stack
} from '@mui/material'
import { fetchPending, fetchEvaluations, submitEvaluation } from '../../api/evaluations'
import RateReviewIcon from '@mui/icons-material/RateReview'
import DoneAllIcon from '@mui/icons-material/DoneAll'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import HistoryIcon from '@mui/icons-material/History'
import CloseIcon from '@mui/icons-material/Close'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import LaunchIcon from '@mui/icons-material/Launch'
import AttachmentIcon from '@mui/icons-material/Attachment'
import LinkIcon from '@mui/icons-material/Link'
import DateRangeIcon from '@mui/icons-material/DateRange'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'

function PendingRow({ s, onEvaluate, isExpanded, onToggleExpand }) {
  return (
    <>
      <TableRow hover sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell sx={{ width: 60, py: 2 }}>
          <IconButton size="small" onClick={onToggleExpand}>
            {isExpanded ? <KeyboardArrowUpIcon sx={{ color: '#ff9100' }} /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e3d59', py: 2 }}>{s.student?.name || '-'}</TableCell>
        <TableCell sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e3d59', py: 2 }}>{s.task?.title || '-'}</TableCell>
        <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73', py: 2 }}>
          {new Date(s.submittedAt).toLocaleString()}
        </TableCell>
        <TableCell sx={{ fontSize: '0.85rem', py: 2 }}>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            {s.fileUrl && (
              <Link 
                href={s.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${s.fileUrl}` : s.fileUrl} 
                target="_blank" 
                rel="noreferrer" 
                sx={{ color: '#ff9100', fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                File
              </Link>
            )}
            {s.projectLink && (
              <Link 
                href={s.projectLink} 
                target="_blank" 
                rel="noreferrer" 
                sx={{ color: '#ff9100', fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Project Link
              </Link>
            )}
            {!s.fileUrl && !s.projectLink && '-'}
          </Box>
        </TableCell>
        <TableCell align="right" sx={{ py: 1.5 }}>
          <Button 
            variant="contained" 
            color="secondary" 
            size="small" 
            onClick={onEvaluate}
            sx={{ 
              py: 0.5, 
              px: 2, 
              borderRadius: 2,
              backgroundColor: '#ff9100', 
              color: '#fff', 
              fontWeight: 800,
              boxShadow: '0 2px 8px rgba(255, 145, 0, 0.15)',
              '&:hover': { 
                backgroundColor: '#e07e00',
                boxShadow: '0 4px 12px rgba(255, 145, 0, 0.3)'
              }
            }}
          >
            Evaluate
          </Button>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 2, p: 3, bgcolor: 'rgba(30, 61, 89, 0.03)', borderRadius: 3.5, border: '1px solid rgba(30, 61, 89, 0.06)' }}>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 800, color: '#1e3d59', mb: 2 }}>
                Pending Submission Details
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Student Remarks / Notes
                  </Typography>
                  <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#1e3d59', mt: 1, lineHeight: 1.5 }}>
                    "{s.remarks || 'No remarks provided.'}"
                  </Typography>
                </Grid>
                {s.task?.description && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Task Instructions / Description
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#1e3d59', mt: 1, whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                      {s.task.description}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  )
}

export default function EvaluatorDashboard() {
  const [submissions, setSubmissions] = useState([])
  const [evaluations, setEvaluations] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedRow, setExpandedRow] = useState(null)
  const [selectedEval, setSelectedEval] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const navigate = useNavigate()

  const loadData = async () => {
    try {
      const [pendingRes, evalRes] = await Promise.all([
        fetchPending(),
        fetchEvaluations()
      ])
      setSubmissions(pendingRes.data.pending || [])
      setEvaluations(evalRes.data.evaluations || [])
    } catch (err) {
      console.error('Failed to load dashboard data', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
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
    setDetailsOpen(true)
  }

  const handleCloseDetails = () => {
    setSelectedEval(null)
    setDetailsOpen(false)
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

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="secondary" />
      </Box>
    )
  }

  const statItems = [
    { label: 'Pending Evaluations', value: submissions.length || 0, icon: <RateReviewIcon />, color: '#ff9100', bgColor: 'rgba(255, 145, 0, 0.08)' },
    { label: 'Graded Submissions', value: evaluations.length || 0, icon: <DoneAllIcon />, color: '#1e3d59', bgColor: 'rgba(30, 61, 89, 0.06)' }
  ]

  return (
    <Box className="animate-fade-in">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>Evaluator Workspace</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500 }}>
            Review student coursework, perform evaluations against task rubrics, and record final marks.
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
          <Grid item xs={12} sm={6} key={index}>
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

      {/* Pending Queue Section */}
      <Paper elevation={0} sx={{ p: 4, mb: 5, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <RateReviewIcon sx={{ color: '#ff9100' }} /> Submissions Awaiting Evaluation
          </Typography>
          <Button 
            component={RouterLink} 
            to="/evaluator/pending" 
            size="small" 
            sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
          >
            Full Queue
          </Button>
        </Box>

        {submissions.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73', fontWeight: 500 }}>
            No submissions awaiting evaluation at this time.
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 60 }} />
                  <TableCell>Student Name</TableCell>
                  <TableCell>Task Title</TableCell>
                  <TableCell>Submitted At</TableCell>
                  <TableCell>Submitted Material</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {submissions.slice(0, 5).map((s) => (
                  <PendingRow 
                    key={s._id} 
                    s={s} 
                    isExpanded={expandedRow === s._id}
                    onToggleExpand={() => setExpandedRow(expandedRow === s._id ? null : s._id)}
                    onEvaluate={() => navigate(`/evaluator/evaluations/${s._id}`)}
                  />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Recently Evaluated Section */}
      <Paper elevation={0} sx={{ p: 4, border: '1px solid rgba(30, 61, 89, 0.06)', borderRadius: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <HistoryIcon sx={{ color: '#ff9100' }} /> Recently Evaluated Submissions
          </Typography>
          <Button 
            component={RouterLink} 
            to="/evaluator/evaluations" 
            size="small" 
            sx={{ color: '#ff9100', fontWeight: 800, '&:hover': { backgroundColor: 'transparent', color: '#e07e00' } }}
          >
            Full History
          </Button>
        </Box>

        {evaluations.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73', fontWeight: 500 }}>
            No evaluated submissions found.
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Student Name</TableCell>
                  <TableCell>Task Title</TableCell>
                  <TableCell align="right">Marks</TableCell>
                  <TableCell align="center">Grade</TableCell>
                  <TableCell>Feedback</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {evaluations.slice(0, 5).map((ev) => {
                  const sub = ev.submissionId
                  const student = sub?.studentId
                  const task = sub?.taskId
                  return (
                    <TableRow 
                      key={ev._id} 
                      hover 
                      onClick={() => handleOpenDetails(ev)}
                      sx={{ cursor: 'pointer', '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1e3d59', py: 2 }}>{student ? student.name : 'Unknown'}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#1e3d59', py: 2 }}>{task ? task.title : 'Deleted Assignment'}</TableCell>
                      <TableCell align="right" sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e3d59', py: 2 }}>
                        {ev.marks !== undefined ? `${ev.marks}%` : '-'}
                      </TableCell>
                      <TableCell align="center" sx={{ py: 1.5 }} onClick={(e) => e.stopPropagation()}>
                        <Chip 
                          label={ev.grade || '-'} 
                          size="small" 
                          variant="outlined" 
                          sx={{ fontWeight: 800, fontSize: '0.7rem', color: '#1e3d59', borderColor: 'rgba(30, 61, 89, 0.15)', height: 22 }} 
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73', maxWidth: 180, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', py: 2 }}>
                        {ev.feedback || '-'}
                      </TableCell>
                      <TableCell sx={{ py: 1.5 }} onClick={(e) => e.stopPropagation()}>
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
                              '#1e3d59',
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
                      <TableCell align="right" sx={{ py: 1.5 }} onClick={(e) => e.stopPropagation()}>
                        <Button 
                          variant="outlined" 
                          size="small"
                          color="secondary"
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
                            color: '#1e3d59',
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
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Details Dialog Modal */}
      <Dialog 
        open={detailsOpen} 
        onClose={handleCloseDetails}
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
              <IconButton onClick={handleCloseDetails} size="small" sx={{ color: '#5c6b73' }}>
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
              <Button onClick={handleCloseDetails} variant="outlined" sx={{ borderRadius: 2.5, fontWeight: 700, px: 3 }}>
                Close
              </Button>
              <Button 
                variant="contained" 
                color="secondary" 
                onClick={() => {
                  handleCloseDetails()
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
