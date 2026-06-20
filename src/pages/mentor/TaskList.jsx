import React, { useEffect, useState } from 'react'
import { Box, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Typography } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import { fetchTasks, deleteTask } from '../../api/tasks'
import { useNavigate } from 'react-router-dom'

export default function TaskList() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetchTasks()
      setTasks(res.data.tasks)
    } catch (err) { console.error(err) } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete task?')) return
    await deleteTask(id)
    load()
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Tasks</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/mentor/tasks/create')}>Create Task</Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Deadline</TableCell>
              <TableCell>Difficulty</TableCell>
              <TableCell>Assigned</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((t) => (
              <TableRow key={t._id || t.id}>
                <TableCell>{t.title}</TableCell>
                <TableCell>{t.deadline ? new Date(t.deadline).toLocaleString() : '-'}</TableCell>
                <TableCell>{t.difficulty}</TableCell>
                <TableCell>{(t.assignedStudents || []).length}</TableCell>
                <TableCell>
                  <IconButton onClick={() => navigate(`/mentor/tasks/${t._id || t.id}/edit`)} size="large"><EditIcon /></IconButton>
                  <IconButton onClick={() => handleDelete(t._id || t.id)} size="large"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}
