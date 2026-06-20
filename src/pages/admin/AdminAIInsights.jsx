import React, { useEffect, useState } from 'react'
import { Box, Typography, Paper, Grid, Card, CardContent, CircularProgress, Button } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { fetchAdminAIInsights } from '../../api/admin'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'

export default function AdminAIInsights() {
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAdminAIInsights()
        setInsights(res.data.insights || null)
      } catch (err) {
        console.error('Failed to load AI insights', err)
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
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>AI Portal Insights</Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>
            System-level diagnostic reports and actionable recommendations compiled by Gemini 1.5 Flash.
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

      {insights ? (
        <Grid container spacing={4}>
          {/* Status summary */}
          <Grid item xs={12}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 4, 
                border: '1px solid #eef2f6', 
                borderRadius: 4, 
                backgroundColor: '#1e3d59', 
                color: '#fff',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <AutoAwesomeIcon sx={{ color: '#ff9100' }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#ff9100', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: '0.85rem' }}>
                  Gemini Diagnostic Overview
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, lineHeight: 1.6, maxWidth: 800 }}>
                {insights.overallStatus}
              </Typography>
            </Paper>
          </Grid>

          {/* Action points */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 4, border: '1px solid #eef2f6', borderRadius: 4, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckCircleOutlineIcon sx={{ color: '#ff9100' }} /> Suggested Action Items
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {insights.actionPoints?.map((item, idx) => (
                  <Box key={idx} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                    <Box 
                      sx={{ 
                        backgroundColor: 'rgba(255, 145, 0, 0.1)', 
                        color: '#ff9100', 
                        borderRadius: '50%', 
                        width: 24, 
                        height: 24, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontWeight: 700,
                        fontSize: '0.8rem'
                      }}
                    >
                      {idx + 1}
                    </Box>
                    <Typography variant="body2" sx={{ color: '#1e3d59', fontWeight: 500, pt: 0.3 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>

          {/* Intervention resources */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 4, border: '1px solid #eef2f6', borderRadius: 4, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <LibraryBooksIcon sx={{ color: '#ff9100' }} /> System Recommendations
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {insights.resourceSuggestions?.map((item, idx) => (
                  <Card key={idx} elevation={0} sx={{ border: '1px solid #eef2f6', borderRadius: 3, backgroundColor: '#fcfdfd' }}>
                    <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ff9100', mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#5c6b73', lineHeight: 1.5 }}>
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      ) : (
        <Paper sx={{ p: 4, textAlign: 'center', border: '1px solid #eef2f6', borderRadius: 3 }}>
          <Typography variant="body1" color="textSecondary">
            Could not retrieve system intelligence diagnostics. Please verify your Gemini API key configurations.
          </Typography>
        </Paper>
      )}
    </Box>
  )
}
