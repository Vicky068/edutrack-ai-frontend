import React, { useEffect, useState } from 'react'
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress, Button } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { fetchAdminNotifications } from '../../api/admin'
import NotificationsIcon from '@mui/icons-material/Notifications'

export default function AdminNotifications() {
  const [notifs, setNotifs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminNotifications()
        setNotifs(res.data.notifications || [])
      } catch (err) {
        console.error('Failed to load system notifications', err)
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
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>System Notifications</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>
            Audit log of all real-time alerts dispatched to users across the learning portal.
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
          <NotificationsIcon sx={{ color: '#ff9100' }} />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>Alerts Log</Typography>
        </Box>

        {notifs.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73' }}>
            No notifications logged in the database.
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Recipient (User)</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Recipient Email</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Alert Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Message</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Dispatched At</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {notifs.map((n) => (
                  <TableRow key={n._id}>
                    <TableCell sx={{ fontWeight: 600 }}>{n.userId?.name || 'Broadcast / System'}</TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>{n.userId?.email || 'All Users'}</TableCell>
                    <TableCell>
                      <Chip 
                        label={n.type} 
                        size="small" 
                        color={n.type === 'taskAssigned' ? 'info' : n.type === 'evaluationCompleted' ? 'success' : 'warning'}
                        sx={{ textTransform: 'capitalize', height: 20, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem', color: '#1e3d59', fontWeight: 500 }}>
                      {n.message}
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem', color: '#5c6b73' }}>
                      {new Date(n.createdAt).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  )
}
