import React, { useEffect, useState } from 'react'
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Typography } from '@mui/material'
import { fetchPending } from '../../api/evaluations'
import { useNavigate } from 'react-router-dom'

export default function EvaluationDashboard() {
  const [pending, setPending] = useState([])
  const navigate = useNavigate()

  const load = async () => {
    try {
      const res = await fetchPending()
      setPending(res.data.pending)
    } catch (err) { console.error(err) }
  }

  useEffect(() => { load() }, [])

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', mb: 1 }}>
          Submissions Queue
        </Typography>
      </Box>
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <Table>
          <TableHead sx={{ backgroundColor: 'action.hover' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Student Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Assignment Title</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Submitted At</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Submitted Material</TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pending.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                  No pending submissions found.
                </TableCell>
              </TableRow>
            ) : (
              pending.map((p) => (
                <TableRow key={p._id || p.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{p.student?.name || '-'}</TableCell>
                  <TableCell>{p.task?.title || '-'}</TableCell>
                  <TableCell>{new Date(p.submittedAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                      {p.fileUrl && (
                        <a 
                          href={p.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${p.fileUrl}` : p.fileUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          style={{ color: '#ff9100', fontWeight: 700, textDecoration: 'none' }}
                        >
                          Download File
                        </a>
                      )}
                      {p.projectLink && (
                        <a 
                          href={p.projectLink} 
                          target="_blank" 
                          rel="noreferrer" 
                          style={{ color: '#ff9100', fontWeight: 700, textDecoration: 'none' }}
                        >
                          Project Link
                        </a>
                      )}
                      {!p.fileUrl && !p.projectLink && '-'}
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      variant="contained" 
                      color="secondary" 
                      size="small"
                      onClick={() => navigate(`/evaluator/evaluations/${p._id}`)}
                      sx={{ textTransform: 'none', fontWeight: 700 }}
                    >
                      Evaluate
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}
