import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Box, TextField, Button, MenuItem, Typography, Select, InputLabel, FormControl, OutlinedInput, Chip, Link } from '@mui/material'
import { getTask, updateTask, fetchStudentsForAssignment } from '../../api/tasks'
import { generateAIText } from '../../api/ai'
import { useNavigate, useParams } from 'react-router-dom'

const difficulties = ['easy', 'medium', 'hard']

export default function EditTask() {
  const { id } = useParams()
  const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: { title: '', description: '', deadline: '', difficulty: 'medium', assignedStudents: [], attachmentUrl: '' } })
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [aiLoading, setAiLoading] = useState(false)
  const [fileObject, setFileObject] = useState(null)
  const [existingFileUrl, setExistingFileUrl] = useState('')

  const titleVal = watch('title')

  useEffect(() => {
    const load = async () => {
      try {
        const [resTask, resStudents] = await Promise.all([getTask(id), fetchStudentsForAssignment()])
        const task = resTask.data.task
        const studentsList = resStudents.data.students
        setStudents(studentsList)
        
        reset({ 
          title: task.title, 
          description: task.description || '', 
          deadline: task.deadline ? task.deadline.slice(0,16) : '', 
          difficulty: task.difficulty || 'medium', 
          assignedStudents: (task.assignedStudents || []).map(s => s._id),
          attachmentUrl: task.attachmentUrl || ''
        })
        setExistingFileUrl(task.attachmentUrl || '')
      } catch (err) { console.error(err) }
    }
    load()
  }, [id])

  const onSubmit = async (data) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('description', data.description)
    if (data.deadline) formData.append('deadline', data.deadline)
    formData.append('difficulty', data.difficulty)
    formData.append('assignedStudents', JSON.stringify(data.assignedStudents || []))
    
    if (fileObject) {
      formData.append('file', fileObject)
    } else {
      formData.append('attachmentUrl', existingFileUrl || data.attachmentUrl || '')
    }

    try {
      await updateTask(id, formData)
      navigate('/mentor')
    } catch (err) {
      console.error(err)
      alert('Failed to update task.')
    }
  }

  const handleAIGenerate = async () => {
    if (!titleVal) {
      alert('Please enter a task title first so the AI knows what topic to describe.')
      return
    }
    setAiLoading(true)
    try {
      const prompt = `Write a professional coursework description and sub-tasks list for a student assignment titled "${titleVal}". Include key learning guidelines.`
      const res = await generateAIText(prompt)
      if (res.data && res.data.text) {
        setValue('description', res.data.text)
      }
    } catch (err) {
      console.error(err)
      alert('Failed to generate description with AI.')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <Box maxWidth={800} className="animate-fade-in">
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, color: '#1e3d59' }}>Edit Task</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller name="title" control={control} render={({ field }) => <TextField fullWidth label="Title" margin="normal" {...field} />} />
        
        <Box sx={{ mb: 2 }}>
          <Controller name="description" control={control} render={({ field }) => <TextField fullWidth label="Description" margin="normal" multiline rows={4} {...field} />} />
          <Button 
            variant="outlined" 
            color="secondary" 
            size="small"
            onClick={handleAIGenerate} 
            disabled={aiLoading}
            sx={{ mt: 0.5, textTransform: 'none', fontWeight: 700 }}
          >
            {aiLoading ? 'Generating Description...' : '✨ Generate Description with AI'}
          </Button>
        </Box>

        <Controller name="deadline" control={control} render={({ field }) => <TextField fullWidth label="Deadline" type="datetime-local" InputLabelProps={{ shrink: true }} margin="normal" {...field} />} />
        
        <Controller name="difficulty" control={control} render={({ field }) => (
          <TextField select fullWidth label="Difficulty" margin="normal" {...field}>
            {difficulties.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
          </TextField>
        )} />

        {/* Reference Document / Attachment Section */}
        <Box sx={{ border: '1px dashed rgba(30, 61, 89, 0.15)', p: 3, borderRadius: 4, my: 2.5, backgroundColor: 'rgba(30, 61, 89, 0.01)' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e3d59', mb: 0.5 }}>
            Reference Materials (Optional)
          </Typography>
          <Typography variant="caption" sx={{ color: '#5c6b73', display: 'block', mb: 2, fontWeight: 500 }}>
            You can either upload a document directly from your device, or paste a reference URL link.
          </Typography>

          {existingFileUrl && (
            <Box sx={{ mb: 2, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(30, 61, 89, 0.04)', display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 705, color: '#1e3d59', fontSize: '0.85rem' }}>
                Current Resource:
              </Typography>
              <Link 
                href={existingFileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${existingFileUrl}` : existingFileUrl} 
                target="_blank" 
                sx={{ 
                  color: '#ff9100', 
                  fontWeight: 800, 
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' } 
                }}
              >
                {existingFileUrl.startsWith('/uploads/') ? existingFileUrl.replace('/uploads/', '') : 'View Current Link'}
              </Link>
              <Button 
                size="small" 
                color="error" 
                variant="text" 
                onClick={() => {
                  setExistingFileUrl('')
                  setValue('attachmentUrl', '')
                }}
                sx={{ ml: 'auto', fontWeight: 700, textTransform: 'none' }}
              >
                Remove
              </Button>
            </Box>
          )}
          
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              component="label"
              color="primary"
              size="small"
              disabled={!!existingFileUrl}
              sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}
            >
              Upload New Document
              <input
                type="file"
                hidden
                onChange={(e) => {
                  const file = e.target.files[0]
                  if (file) {
                    setFileObject(file)
                    setExistingFileUrl('')
                  }
                }}
              />
            </Button>
            {fileObject ? (
              <Chip 
                label={fileObject.name} 
                onDelete={() => setFileObject(null)}
                size="small"
                sx={{ fontWeight: 700 }}
              />
            ) : (
              !existingFileUrl && (
                <Typography variant="caption" sx={{ color: '#5c6b73', fontWeight: 500 }}>
                  No file selected
                </Typography>
              )
            )}
          </Box>

          <Controller name="attachmentUrl" control={control} render={({ field }) => (
            <TextField 
              fullWidth 
              label="Or Paste Reference URL Link" 
              placeholder="e.g., Google Drive, GitHub, or Dropbox URL" 
              size="small"
              disabled={!!fileObject || !!existingFileUrl}
              {...field} 
            />
          )} />
        </Box>

        <FormControl fullWidth margin="normal" sx={{ mb: 3 }}>
          <InputLabel id="assigned-label">Assign Students</InputLabel>
          <Controller name="assignedStudents" control={control} render={({ field }) => (
            <Select
              labelId="assigned-label"
              multiple
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              input={<OutlinedInput label="Assign Students" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((id) => {
                    const s = students.find((x) => x._id === id)
                    return <Chip key={id} label={s ? s.name : id} size="small" sx={{ fontWeight: 600 }} />
                  })}
                </Box>
              )}
            >
              {students.map((s) => (
                <MenuItem key={s._id} value={s._id}>{s.name} — {s.email}</MenuItem>
              ))}
            </Select>
          )} />
        </FormControl>

        <Button 
          type="submit" 
          variant="contained" 
          color="secondary"
          sx={{ 
            mt: 2, 
            px: 4, 
            py: 1.2, 
            fontWeight: 800,
            backgroundColor: '#ff9100',
            color: '#fff',
            boxShadow: '0 4px 12px rgba(255, 145, 0, 0.2)',
            '&:hover': {
              backgroundColor: '#e07e00',
              boxShadow: '0 6px 16px rgba(255, 145, 0, 0.3)'
            }
          }}
        >
          Save
        </Button>
      </form>
    </Box>
  )
}
