import React, { useEffect, useState } from 'react'
import { Box, TextField, Button, Typography, MenuItem, Grid, Paper, Divider } from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import { getSubmission, submitEvaluation } from '../../api/evaluations'
import { generateAIText } from '../../api/ai'
import { useParams, useNavigate } from 'react-router-dom'

const statuses = ['submitted', 'approved', 'rejected']

export default function FeedbackForm() {
  const { id } = useParams()
  const { control, handleSubmit, reset, setValue, watch } = useForm({ defaultValues: { marks: '', feedback: '', grade: '', status: 'submitted' } })
  const navigate = useNavigate()
  const [submissionData, setSubmissionData] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)

  const marksVal = watch('marks')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getSubmission(id)
        const { submission, evaluation } = res.data
        setSubmissionData(submission)
        reset({ marks: evaluation?.marks || '', feedback: evaluation?.feedback || '', grade: evaluation?.grade || '', status: evaluation?.status || 'submitted' })
      } catch (err) { console.error(err) }
    }
    load()
  }, [id])

  const onSubmit = async (data) => {
    await submitEvaluation(id, data)
    navigate('/evaluator/pending')
  }

  const handleAIGenerate = async () => {
    if (!marksVal) {
      alert('Please enter a marks percentage first (e.g. 85) so the AI can tailor the feedback and suggest a grade.')
      return
    }
    setAiLoading(true)
    try {
      const taskTitle = submissionData?.taskId?.title || 'the assigned task'
      const submissionRemarks = submissionData?.remarks || 'None'
      const prompt = `Write a constructive review feedback (2-3 sentences) for a student submission.
Task Title: "${taskTitle}"
Student Score: ${marksVal}%
Student Remarks: "${submissionRemarks}"

Provide your response as a JSON string with the following keys:
- "feedback": constructive feedback comment
- "grade": suggested grade letter (e.g., A+, A, B, C, F)

Format: {"feedback": "...", "grade": "..."}. Do not wrap in markdown code blocks. Return JSON only.`

      const res = await generateAIText(prompt)
      if (res.data && res.data.text) {
        try {
          const parsed = JSON.parse(res.data.text)
          if (parsed.feedback) setValue('feedback', parsed.feedback)
          if (parsed.grade) setValue('grade', parsed.grade)
        } catch (e) {
          console.error('Failed to parse AI response as JSON', e)
          const text = res.data.text
          const feedbackMatch = text.match(/"feedback":\s*"([^"]+)"/)
          const gradeMatch = text.match(/"grade":\s*"([^"]+)"/)
          if (feedbackMatch) setValue('feedback', feedbackMatch[1])
          if (gradeMatch) setValue('grade', gradeMatch[1])
        }
      }
    } catch (err) {
      console.error(err)
      alert('Failed to generate feedback with AI.')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <Box maxWidth={800}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1e3d59' }}>Review Submission</Typography>
      <Typography variant="body2" sx={{ color: '#5c6b73', mb: 4 }}>
        Grade student coursework, leave comments, select a status, or use AI recommendation assistance.
      </Typography>

      {submissionData && (
        <Paper elevation={0} sx={{ p: 3, mb: 4, border: '1px solid #eef2f6', borderRadius: 3, backgroundColor: '#f8f9fa' }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 2 }}>Submission & Assignment Details</Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, textTransform: 'uppercase' }}>Student Name</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e3d59' }}>{submissionData.studentId?.name || 'Unknown student'}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, textTransform: 'uppercase' }}>Student Email</Typography>
              <Typography variant="body1" sx={{ color: '#1e3d59' }}>{submissionData.studentId?.email || '-'}</Typography>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 1 }} />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, textTransform: 'uppercase' }}>Assignment Task</Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, color: '#ff9100' }}>{submissionData.taskId?.title || 'Untitled Task'}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, textTransform: 'uppercase' }}>Submitted At</Typography>
              <Typography variant="body1" sx={{ color: '#1e3d59' }}>{new Date(submissionData.submittedAt).toLocaleString()}</Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, textTransform: 'uppercase' }}>Task Description</Typography>
              <Typography variant="body2" sx={{ color: '#1e3d59', mt: 0.5, whiteSpace: 'pre-line' }}>{submissionData.taskId?.description || 'No description provided.'}</Typography>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 1 }} />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 700, textTransform: 'uppercase' }}>Student Remarks / Notes</Typography>
              <Typography variant="body2" sx={{ color: '#1e3d59', mt: 0.5, fontStyle: 'italic', backgroundColor: '#fff', p: 1.5, borderRadius: 2, border: '1px solid #eef2f6' }}>
                "{submissionData.remarks || 'No remarks provided.'}"
              </Typography>
            </Grid>

            <Grid item xs={12} sx={{ mt: 1 }}>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {submissionData.fileUrl && (
                  <Button 
                    variant="contained" 
                    href={submissionData.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${submissionData.fileUrl}` : submissionData.fileUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    sx={{ 
                      backgroundColor: '#1e3d59', 
                      color: '#fff', 
                      fontWeight: 700,
                      textTransform: 'none',
                      '&:hover': { backgroundColor: '#ff9100' }
                    }}
                  >
                    Download / View Submitted File
                  </Button>
                )}
                {submissionData.projectLink && (
                  <Button 
                    variant="outlined" 
                    href={submissionData.projectLink} 
                    target="_blank" 
                    rel="noreferrer"
                    sx={{ 
                      borderColor: '#ff9100', 
                      color: '#ff9100', 
                      fontWeight: 700,
                      textTransform: 'none',
                      '&:hover': { borderColor: '#e07e00', backgroundColor: 'rgba(255, 145, 0, 0.04)' }
                    }}
                  >
                    View Project Link
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </Paper>
      )}

      <Paper elevation={0} sx={{ p: 3, border: '1px solid #eef2f6', borderRadius: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 2 }}>Grade & Feedback Form</Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller name="marks" control={control} render={({ field }) => <TextField fullWidth label="Marks (%)" margin="normal" type="number" {...field} />} />
          <Controller name="grade" control={control} render={({ field }) => <TextField fullWidth label="Grade" margin="normal" {...field} />} />
          <Controller name="feedback" control={control} render={({ field }) => <TextField fullWidth label="Feedback Comments" margin="normal" multiline rows={4} {...field} />} />
          
          <Button 
            variant="outlined" 
            color="secondary" 
            onClick={handleAIGenerate} 
            disabled={aiLoading}
            sx={{ mt: 1, mb: 1, textTransform: 'none', fontWeight: 700 }}
          >
            {aiLoading ? 'Generating Feedback & Grade...' : '✨ Generate Feedback & Grade with AI'}
          </Button>

          <Controller name="status" control={control} render={({ field }) => (
            <TextField select fullWidth label="Status" margin="normal" {...field}>
              {statuses.map((s) => <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>{s}</MenuItem>)}
            </TextField>
          )} />
          <Button 
            type="submit" 
            variant="contained" 
            sx={{ 
              mt: 3, 
              backgroundColor: '#ff9100', 
              color: '#fff', 
              fontWeight: 700,
              px: 4,
              '&:hover': { backgroundColor: '#e07e00' }
            }}
          >
            Save Review
          </Button>
        </form>
      </Paper>
    </Box>
  )
}
