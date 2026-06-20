import React, { useEffect, useState } from 'react'
import { Box, Grid, Paper, Typography, CircularProgress, Divider } from '@mui/material'
import { fetchAdminOverview } from '../../api/analytics'
import PieChartComponent from '../../components/charts/PieChartComponent'
import BarChartComponent from '../../components/charts/BarChartComponent'
import GroupIcon from '@mui/icons-material/Group'
import AssignmentIcon from '@mui/icons-material/Assignment'
import AssessmentIcon from '@mui/icons-material/Assessment'

export default function AdminAnalytics() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminOverview()
        setData(res.data)
      } catch (err) { 
        console.error('Failed to load admin analytics', err) 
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

  if (!data) {
    return (
      <Box sx={{ p: 4, textAlign: 'center', color: '#5c6b73' }}>
        No analytics data available at this time.
      </Box>
    )
  }

  const roles = (data.usersByRole || []).map((r) => ({ name: r._id, value: r.count }))
  const tasks = (data.tasksByDifficulty || []).map((t) => ({ name: t._id, value: t.count }))

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>Admin Analytics</Typography>
        <Typography variant="body2" sx={{ color: '#5c6b73' }}>
          System-wide performance indicators, task distributions, and cohort breakdowns.
        </Typography>
      </Box>

      {/* Metrics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#5c6b73', mb: 0.5 }}>Total Registered Users</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>{data.totalUsers || 0}</Typography>
              <Typography variant="caption" sx={{ color: '#ff9100', fontWeight: 700 }}>
                S: {data.totalStudents || 0} | M: {data.totalMentors || 0} | E: {data.totalEvaluators || 0}
              </Typography>
            </Box>
            <Box sx={{ p: 1.5, borderRadius: 3, backgroundColor: 'rgba(255, 145, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <GroupIcon sx={{ color: '#ff9100', fontSize: 32 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#5c6b73', mb: 0.5 }}>Active Curricula Tasks</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>{data.totalTasks || 0}</Typography>
              <Typography variant="caption" sx={{ color: '#5c6b73' }}>
                Submissions Uploaded: {data.totalSubmissions || 0}
              </Typography>
            </Box>
            <Box sx={{ p: 1.5, borderRadius: 3, backgroundColor: 'rgba(30, 61, 89, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AssignmentIcon sx={{ color: '#1e3d59', fontSize: 32 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#5c6b73', mb: 0.5 }}>Global Cohort Average</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>
                {data.avgMarks ? `${data.avgMarks.toFixed(1)}%` : 'N/A'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#5c6b73' }}>
                Evaluations Completed: {data.totalEvaluations || 0}
              </Typography>
            </Box>
            <Box sx={{ p: 1.5, borderRadius: 3, backgroundColor: 'rgba(30, 61, 89, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AssessmentIcon sx={{ color: '#1e3d59', fontSize: 32 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts section */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 2 }}>Users by Role</Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
              <PieChartComponent data={roles} />
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 2 }}>Tasks by Difficulty</Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
              <BarChartComponent data={tasks} xKey="name" bars={[{ dataKey: 'value', fill: '#ff9100' }]} />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
