import React, { useEffect, useState } from 'react'
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Button } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { fetchAdminPerformance } from '../../api/admin'
import InsightsIcon from '@mui/icons-material/Insights'

export default function AdminPerformance() {
  const [perf, setPerf] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminPerformance()
        setPerf(res.data.performance || [])
      } catch (err) {
        console.error('Failed to load performance stats', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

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
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Student Performance</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>
            Monitor academic metrics, task completions, and average scores of all registered students.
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
          <InsightsIcon sx={{ color: '#ff9100' }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>Performance Leaderboard</Typography>
        </Box>

        {perf.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73' }}>
            No student performance data found.
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Student Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Assigned Tasks</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Submitted Tasks</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Completion Rate</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Average Marks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {perf.map((p) => {
                  const rate = p.totalAssigned > 0 ? (p.totalSubmitted / p.totalAssigned) * 100 : 0
                  return (
                    <TableRow key={p._id}>
                      <TableCell sx={{ fontWeight: 600 }}>{p.name}</TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73' }}>{p.email}</TableCell>
                      <TableCell align="right">{p.totalAssigned}</TableCell>
                      <TableCell align="right">{p.totalSubmitted}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, color: rate >= 80 ? '#2e7d32' : rate >= 50 ? '#ff9100' : '#d32f2f' }}>
                        {rate.toFixed(0)}%
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, color: '#1e3d59' }}>
                        {p.avgMarks ? `${p.avgMarks.toFixed(1)}%` : 'N/A'}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  )
}
