import React, { useEffect, useState } from 'react'
import { Box, Paper, Typography } from '@mui/material'
import { fetchMentorPerformance } from '../../api/analytics'
import BarChartComponent from '../../components/charts/BarChartComponent'

export default function MentorAnalytics() {
  const [perf, setPerf] = useState([])

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchMentorPerformance()
        setPerf(res.data.performance.map((p) => ({ name: p.name, avgMarks: p.avgMarks })))
      } catch (err) { console.error(err) }
    }
    load()
  }, [])

  return (
    <Box>
      <Typography variant="h5" mb={2}>Student Performance</Typography>
      <Paper sx={{ p: 2 }}>
        <BarChartComponent data={perf} xKey="name" bars={[{ dataKey: 'avgMarks', fill: '#82ca9d' }]} />
      </Paper>
    </Box>
  )
}
