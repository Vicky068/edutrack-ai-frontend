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
  Link, 
  CircularProgress, 
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Grid
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { fetchAdminSubmissions } from '../../api/admin'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'

export default function AdminSubmissions() {
  const [subs, setSubs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedSub, setSelectedSub] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminSubmissions()
        setSubs(res.data.submissions || [])
      } catch (err) {
        console.error('Failed to load submissions', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleRowClick = (sub) => {
    setSelectedSub(sub)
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
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>All Submissions</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>
            Monitor and access all coursework uploads submitted by students. Click on a submission to view details.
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
          <CloudUploadIcon sx={{ color: '#ff9100' }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>Student Submissions</Typography>
        </Box>

        {subs.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73' }}>
            No submissions found in the database.
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Student Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Task Title</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Submitted At</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Remarks</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Submitted Material</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {subs.map((s) => (
                  <TableRow 
                    key={s._id} 
                    onClick={() => handleRowClick(s)}
                    sx={{ 
                      cursor: 'pointer',
                      transition: '0.2s',
                      '&:hover': { backgroundColor: 'rgba(30, 61, 89, 0.03)' }
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600, color: '#1e3d59' }}>{s.studentId?.name || 'N/A'}</TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>{s.studentId?.email || 'N/A'}</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#1e3d59' }}>{s.taskId?.title || 'N/A'}</TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>
                      {new Date(s.submittedAt).toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {s.remarks || 'No remarks'}
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }} onClick={(e) => e.stopPropagation()}>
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Submission Details Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, color: '#1e3d59' }}>
          Submission Details
        </DialogTitle>
        <DialogContent dividers>
          {selectedSub && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Student</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3d59' }}>{selectedSub.studentId?.name || 'N/A'}</Typography>
                  <Typography variant="caption" color="textSecondary">{selectedSub.studentId?.email}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Submitted At</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3d59' }}>
                    {new Date(selectedSub.submittedAt).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>

              <Divider />

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Task Assignment</Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: '#1e3d59', mb: 0.5 }}>{selectedSub.taskId?.title || 'N/A'}</Typography>
                {selectedSub.taskId?.createdBy && (
                  <Typography variant="caption" color="textSecondary">
                    Created by Mentor: {selectedSub.taskId.createdBy.name} ({selectedSub.taskId.createdBy.email})
                  </Typography>
                )}
              </Box>

              <Box>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Student Remarks</Typography>
                <Typography variant="body2" sx={{ color: '#5c6b73', whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                  {selectedSub.remarks || 'No student remarks provided.'}
                </Typography>
              </Box>

              <Divider />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {selectedSub.fileUrl && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Attachment File</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {selectedSub.fileUrl.split('/').pop()}
                      </Typography>
                    </Box>
                    <Button
                      variant="contained"
                      color="secondary"
                      component="a"
                      href={selectedSub.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${selectedSub.fileUrl}` : selectedSub.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      sx={{ backgroundColor: '#ff9100', color: '#fff', fontWeight: 700, '&:hover': { backgroundColor: '#e07e00' } }}
                    >
                      Download Attachment
                    </Button>
                  </Box>
                )}
                {selectedSub.projectLink && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>Project Link</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500, wordBreak: 'break-all', maxWidth: 300 }}>
                        {selectedSub.projectLink}
                      </Typography>
                    </Box>
                    <Button
                      variant="outlined"
                      color="secondary"
                      component="a"
                      href={selectedSub.projectLink}
                      target="_blank"
                      rel="noreferrer"
                      sx={{ borderColor: '#ff9100', color: '#ff9100', fontWeight: 700, '&:hover': { borderColor: '#e07e00', backgroundColor: 'rgba(255, 145, 0, 0.04)' } }}
                    >
                      Open Link
                    </Button>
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
