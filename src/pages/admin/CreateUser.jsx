import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Box, TextField, Button, MenuItem, Typography } from '@mui/material'
import { createUser } from '../../api/users'
import { generateAIText } from '../../api/ai'
import { useNavigate } from 'react-router-dom'

const roles = ['student', 'mentor', 'evaluator', 'admin']

export default function CreateUser() {
  const { handleSubmit, control, setValue, watch } = useForm({ defaultValues: { name: '', email: '', password: '', role: 'student' } })
  const navigate = useNavigate()
  const [aiLoading, setAiLoading] = useState(false)

  const roleVal = watch('role')

  const onSubmit = async (data) => {
    await createUser(data)
    navigate('/admin')
  }

  const handleAIGenerate = async () => {
    setAiLoading(true)
    try {
      const prompt = `Generate a JSON object for a new user with the role of "${roleVal}". The JSON object must contain three keys: "name" (a realistic full name of a person, e.g. Aarav Sharma or Dr. Suresh Malhotra), "email" (a professional email address matching the name, e.g., aarav.sharma@gmail.com), and "password" (a standard secure password like Aarav@123). Do not include markdown code block wrappers. Return raw JSON string only.`
      const res = await generateAIText(prompt)
      if (res.data && res.data.text) {
        try {
          const parsed = JSON.parse(res.data.text)
          if (parsed.name) setValue('name', parsed.name)
          if (parsed.email) setValue('email', parsed.email)
          if (parsed.password) setValue('password', parsed.password)
        } catch (e) {
          console.error('Failed to parse AI response as JSON', e)
          const text = res.data.text
          const nameMatch = text.match(/"name":\s*"([^"]+)"/)
          const emailMatch = text.match(/"email":\s*"([^"]+)"/)
          const passwordMatch = text.match(/"password":\s*"([^"]+)"/)
          if (nameMatch) setValue('name', nameMatch[1])
          if (emailMatch) setValue('email', emailMatch[1])
          if (passwordMatch) setValue('password', passwordMatch[1])
        }
      }
    } catch (err) {
      console.error(err)
      alert('Failed to generate user details with AI.')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <Box maxWidth={600}>
      <Typography variant="h6" mb={2}>Create User</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller name="name" control={control} render={({ field }) => <TextField fullWidth label="Name" margin="normal" {...field} />} />
        <Controller name="email" control={control} render={({ field }) => <TextField fullWidth label="Email" margin="normal" {...field} />} />
        <Controller name="password" control={control} render={({ field }) => <TextField fullWidth label="Password" margin="normal" type="password" {...field} />} />
        <Controller name="role" control={control} render={({ field }) => (
          <TextField select fullWidth label="Role" margin="normal" {...field}>
            {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
          </TextField>
        )} />
        
        <Button 
          variant="outlined" 
          color="secondary" 
          onClick={handleAIGenerate} 
          disabled={aiLoading}
          sx={{ mt: 1, mb: 1, textTransform: 'none', fontWeight: 700, display: 'block' }}
        >
          {aiLoading ? 'Generating User Details...' : '✨ Generate Details with AI'}
        </Button>

        <Button type="submit" variant="contained" sx={{ mt: 2 }}>Create</Button>
      </form>
    </Box>
  )
}
