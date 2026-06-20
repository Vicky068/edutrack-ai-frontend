import React, { useEffect, useState } from 'react'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { fetchStudentProgress } from '../../api/analytics'
import BarChartComponent from '../../components/charts/BarChartComponent'
import LineChartComponent from '../../components/charts/LineChartComponent'

export default function StudentAnalytics() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchStudentProgress()
        setData(res.data)
      } catch (err) { console.error(err) }
    }
    load()
  }, [])

  if (!data) return <div>Loading...</div>

  const counts = [
    { name: 'Assigned', value: data.totalAssigned },
    { name: 'Submitted', value: data.submittedCount },
    { name: 'Approved', value: data.approvedCount }
  ]

  const trend = [
    { name: 'Avg Marks', value: parseFloat(data.avgMarks.toFixed(2)) }
  ]

  return (
    <Box>
      <Typography variant="h5" mb={2}>Progress Report</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Counts</Typography>
            <BarChartComponent data={counts} xKey="name" bars={[{ dataKey: 'value', fill: '#8884d8' }]} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Average Marks</Typography>
            <LineChartComponent data={trend} xKey="name" lineKey="value" />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
