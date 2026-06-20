import React, { useState, useEffect } from 'react'
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Stack, 
  Chip, 
  CircularProgress, 
  Paper, 
  Grid, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  TextField,
  Divider
} from '@mui/material'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import FavoriteIcon from '@mui/icons-material/Favorite'
import { getRecommendations, fetchLatestRecommendations } from '../../api/ai'
import { fetchMySubmissions } from '../../api/submissions'
import { fetchStudentProgress } from '../../api/analytics'

export default function AISuggestions() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [evaluation, setEvaluation] = useState(null)
  
  // Custom form overrides
  const [customWeakAreas, setCustomWeakAreas] = useState('')
  const [customFeedback, setCustomFeedback] = useState('')
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const [progressRes, aiRes] = await Promise.all([
          fetchStudentProgress(),
          fetchLatestRecommendations()
        ])
        setStats(progressRes.data)
        if (aiRes.data.evaluation) {
          setEvaluation(aiRes.data.evaluation)
          setResult(aiRes.data.evaluation.aiRecommendations)
        }
      } catch (err) {
        console.error('Failed to load student progress / AI recommendations', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const handleGenerate = async (useAuto = true) => {
    setLoading(true)
    try {
      let payload = {}
      if (useAuto && stats) {
        // Auto-generate payload from student analytics
        payload = {
          marks: [stats.avgMarks || 75],
          feedback: `Student has completed ${stats.submittedCount} assignments. Overall approval count is ${stats.approvedCount}.`,
          weakAreas: ['practical exercises', 'rubric-alignment']
        }
      } else {
        // Manual override form
        payload = {
          marks: stats ? [stats.avgMarks || 75] : [70],
          feedback: customFeedback || 'Wants custom recommendations.',
          weakAreas: customWeakAreas ? customWeakAreas.split(',').map(s => s.trim()).filter(Boolean) : ['general improvement']
        }
      }

      const res = await getRecommendations(payload)
      setResult(res.recommendations)
    } catch (e) {
      console.error(e)
      alert('Failed to fetch AI study suggestions. Make sure backend and AI services are running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ pb: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoAwesomeIcon sx={{ color: '#ff9100' }} /> AI Study Suggestions
          </Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73' }}>
            Personalized learning paths, weekly study plans, and resources powered by EduTrack AI.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          color="secondary" 
          onClick={() => handleGenerate(true)} 
          disabled={loading}
          sx={{ 
            backgroundColor: '#ff9100', 
            color: '#fff', 
            fontWeight: 700,
            px: 3, 
            '&:hover': { backgroundColor: '#e07e00' }
          }}
        >
          {loading ? <CircularProgress size={20} color="inherit" /> : 'Auto-Generate Suggestions'}
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Input Panel */}
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#1e3d59' }}>
              Custom Target Focus
            </Typography>
            <Typography variant="body2" sx={{ color: '#5c6b73', mb: 3 }}>
              Enter specific subject matters or challenges to tailor your AI suggestions.
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Subject Focus / Weak Areas</Typography>
              <TextField 
                fullWidth 
                placeholder="e.g. data structures, essay structure, time management" 
                value={customWeakAreas}
                onChange={(e) => setCustomWeakAreas(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Additional Feedback / Context</Typography>
              <TextField 
                fullWidth 
                multiline 
                minRows={3} 
                placeholder="e.g. I need to prepare for my programming finals next month."
                value={customFeedback}
                onChange={(e) => setCustomFeedback(e.target.value)}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            </Box>

            <Button 
              variant="outlined" 
              fullWidth 
              onClick={() => handleGenerate(false)}
              disabled={loading}
              sx={{ borderColor: '#1e3d59', color: '#1e3d59', fontWeight: 700 }}
            >
              Generate Customized Plan
            </Button>
          </Paper>
        </Grid>

        {/* Results Panel */}
        <Grid item xs={12} md={8}>
          {loading ? (
            <Paper sx={{ p: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
              <CircularProgress color="secondary" size={40} sx={{ mb: 2 }} />
              <Typography variant="body2" sx={{ color: '#5c6b73' }}>EduTrack AI is compiling your performance records...</Typography>
            </Paper>
          ) : result ? (
            <Stack spacing={3}>
              {evaluation && (
                <Paper 
                  elevation={0} 
                  sx={{ 
                    p: 2, 
                    border: '1px solid rgba(255, 145, 0, 0.3)', 
                    borderRadius: 3, 
                    backgroundColor: 'rgba(255, 145, 0, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5
                  }}
                >
                  <AutoAwesomeIcon sx={{ color: '#ff9100' }} />
                  <Typography variant="body2" sx={{ color: '#1e3d59', fontWeight: 600 }}>
                    Recommendations generated automatically from your <strong>{evaluation.submissionId?.taskId?.title || 'coursework'}</strong> evaluation (Score: <strong>{evaluation.marks}%</strong>).
                  </Typography>
                </Paper>
              )}
              {/* Weak Areas & Tips */}
              <Paper elevation={0} sx={{ p: 4, border: '1px solid #eef2f6', borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1e3d59' }}>
                  <CheckCircleOutlineIcon sx={{ color: '#ff9100' }} /> Improvement Areas & Tips
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#5c6b73' }}>Identified Focus Metrics:</Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {(result.improvementAreas || result.weakAreas || []).map((area, i) => (
                      <Chip key={i} label={area} color="primary" variant="outlined" sx={{ fontWeight: 600, borderColor: 'rgba(30, 61, 89, 0.3)' }} />
                    ))}
                  </Stack>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: '#5c6b73' }}>Actionable Improvement Tips:</Typography>
                <List dense>
                  {(result.tips || [
                    'Review previous submission rubrics and correct feedback comments before coding.',
                    'Spend at least 30 minutes reading reference materials and documentation.',
                    'Test your assignments against sample test-cases prior to final upload.'
                  ]).map((tip, i) => (
                    <ListItem key={i} disableGutters>
                      <ListItemIcon sx={{ minWidth: 30 }}><CheckCircleOutlineIcon sx={{ color: '#2e7d32', fontSize: 20 }} /></ListItemIcon>
                      <ListItemText primary={tip} primaryTypographyProps={{ variant: 'body2', sx: { color: '#1e3d59', fontWeight: 500 } }} />
                    </ListItem>
                  ))}
                </List>
              </Paper>

              {/* Weekly Study Plan */}
              <Paper elevation={0} sx={{ p: 4, border: '1px solid #eef2f6', borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1, color: '#1e3d59' }}>
                  <CalendarMonthIcon sx={{ color: '#ff9100' }} /> Weekly Study Calendar
                </Typography>

                {Array.isArray(result.weeklyPlan) ? result.weeklyPlan.map((w, idx) => (
                  <Box key={idx} sx={{ mb: idx < result.weeklyPlan.length - 1 ? 3 : 0 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#ff9100', mb: 1.5 }}>
                      Week {w.week || idx + 1} Calendar
                    </Typography>
                    
                    <Grid container spacing={2}>
                      {(w.days || []).map((dayDesc, dayIdx) => (
                        <Grid item xs={12} sm={6} key={dayIdx}>
                          <Paper sx={{ p: 2, backgroundColor: '#f8f9fa', borderLeft: '4px solid #ff9100', height: '100%' }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e3d59', mb: 0.5 }}>
                              Day {dayIdx + 1} Focus
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#5c6b73', lineHeight: 1.4, display: 'block' }}>
                              {dayDesc}
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )) : (
                  <Typography variant="body2" sx={{ color: '#5c6b73' }}>No explicit weekly steps returned. Focus on daily task modules.</Typography>
                )}
              </Paper>

              {/* Recommended Resources */}
              <Paper elevation={0} sx={{ p: 4, border: '1px solid #eef2f6', borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#1e3d59' }}>
                  <MenuBookIcon sx={{ color: '#ff9100' }} /> Recommended Resources
                </Typography>
                
                <List dense>
                  {(result.resources || []).map((res, i) => (
                    <ListItem key={i} disableGutters>
                      <ListItemIcon sx={{ minWidth: 30 }}><MenuBookIcon sx={{ color: '#ff9100', fontSize: 20 }} /></ListItemIcon>
                      <ListItemText 
                        primary={
                          <a href={res.url || '#'} target="_blank" rel="noreferrer" style={{ color: '#ff9100', fontWeight: 700, textDecoration: 'none' }}>
                            {res.title || res}
                          </a>
                        } 
                        secondary={res.type || 'Study Guide'}
                        primaryTypographyProps={{ variant: 'body2' }} 
                        secondaryTypographyProps={{ variant: 'caption', sx: { display: 'block' } }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>

              {/* Motivation */}
              <Paper elevation={0} sx={{ p: 3, borderRadius: 3, backgroundColor: 'rgba(30, 61, 89, 0.05)', borderLeft: '6px solid #1e3d59' }}>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e3d59', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                  <FavoriteIcon sx={{ color: '#ff9100', fontSize: 16 }} /> Motivation Note
                </Typography>
                <Typography variant="body1" sx={{ fontStyle: 'italic', color: '#1e3d59', fontWeight: 600 }}>
                  "{result.motivation || 'Consistency is the key to unlocking your potential. Keep pushing, one task at a time!'}"
                </Typography>
              </Paper>
            </Stack>
          ) : (
            <Paper sx={{ p: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300, border: '2px dashed #eef2f6', borderRadius: 4 }}>
              <AutoAwesomeIcon sx={{ fontSize: 60, color: 'rgba(30, 61, 89, 0.1)', mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1 }}>No Suggestions Generated Yet</Typography>
              <Typography variant="body2" sx={{ color: '#5c6b73', mb: 3, textAlign: 'center', maxWidth: 400 }}>
                Click the auto-generate button above or customize your target subjects on the left to start compiling your customized study suggestions.
              </Typography>
              <Button 
                variant="contained" 
                color="secondary"
                onClick={() => handleGenerate(true)}
                sx={{ backgroundColor: '#ff9100', '&:hover': { backgroundColor: '#e07e00' } }}
              >
                Auto-Generate Now
              </Button>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}
