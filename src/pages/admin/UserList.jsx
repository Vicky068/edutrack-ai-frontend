import React, { useEffect, useState } from 'react'
import { Box, Button, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Typography, Tabs, Tab, CircularProgress, Chip, InputAdornment, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import BlockIcon from '@mui/icons-material/Block'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import SearchIcon from '@mui/icons-material/Search'
import AttachmentIcon from '@mui/icons-material/Attachment'
import LinkIcon from '@mui/icons-material/Link'
import { fetchUsers, deleteUser, updateUser } from '../../api/users'
import { fetchAdminTasks, fetchAdminSubmissions, fetchAdminEvaluations } from '../../api/admin'
import { useNavigate } from 'react-router-dom'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [tabVal, setTabVal] = useState('student')
  const navigate = useNavigate()

  const [selectedUser, setSelectedUser] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyData, setHistoryData] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)

  const handleOpenHistory = async (user) => {
    setSelectedUser(user)
    setHistoryOpen(true)
    setHistoryLoading(true)
    setHistoryData([])
    try {
      if (user.role === 'mentor') {
        const res = await fetchAdminTasks({ createdBy: user._id || user.id })
        setHistoryData(res.data.tasks || [])
      } else if (user.role === 'evaluator') {
        const res = await fetchAdminEvaluations({ evaluatorId: user._id || user.id })
        setHistoryData(res.data.evaluations || [])
      } else if (user.role === 'student') {
        const res = await fetchAdminSubmissions({ studentId: user._id || user.id })
        setHistoryData(res.data.submissions || [])
      }
    } catch (err) {
      console.error('Failed to fetch user history', err)
    } finally {
      setHistoryLoading(false)
    }
  }

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetchUsers({ q: query, role: tabVal })
      setUsers(res.data.users)
    } catch (err) {
      console.error(err)
    } finally { setLoading(false) }
  }

  useEffect(() => {
    load()
  }, [tabVal])

  const handleSearch = () => load()

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return
    await deleteUser(id)
    load()
  }

  const handleToggleStatus = async (user) => {
    const nextEnabledState = user.enabled === false ? true : false
    const actionText = nextEnabledState ? 'enable' : 'disable'
    if (!confirm(`Are you sure you want to ${actionText} this user?`)) return
    await updateUser(user._id || user.id, { enabled: nextEnabledState })
    load()
  }

  return (
    <Box className="animate-fade-in">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} sx={{ flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#1e3d59' }}>
            User Management
          </Typography>
          <Typography variant="body2" sx={{ color: '#5c6b73', fontWeight: 500, mt: 0.5 }}>
            View, search, edit, enable or disable platform accounts based on roles.
          </Typography>
        </Box>
        <Box display="flex" gap={1.5} alignItems="center" sx={{ flexWrap: 'wrap' }}>
          <TextField 
            size="small" 
            placeholder={`Search ${tabVal}s...`} 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
            sx={{ 
              width: 240,
              '& .MuiOutlinedInput-root': { borderRadius: 2.5 }
            }}
          />
          <Button variant="contained" onClick={handleSearch} sx={{ borderRadius: 2.5 }}>Search</Button>
          <Button 
            startIcon={<AddIcon />} 
            variant="contained" 
            color="secondary" 
            onClick={() => navigate('/admin/users/create')}
            sx={{ 
              borderRadius: 2.5,
              backgroundColor: '#ff9100',
              color: '#ffffff',
              boxShadow: '0px 4px 12px rgba(255, 145, 0, 0.2)',
              '&:hover': { 
                backgroundColor: '#e07e00',
                boxShadow: '0px 6px 16px rgba(255, 145, 0, 0.35)'
              }
            }}
          >
            Create User
          </Button>
        </Box>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3.5 }}>
        <Tabs 
          value={tabVal} 
          onChange={(e, newVal) => { setQuery(''); setTabVal(newVal); }} 
          aria-label="user role tabs" 
          textColor="primary" 
          indicatorColor="secondary"
          sx={{
            '& .MuiTabs-indicator': {
              height: 3,
              borderRadius: '3px 3px 0 0'
            }
          }}
        >
          <Tab label="Students" value="student" />
          <Tab label="Mentors" value="mentor" />
          <Tab label="Evaluators" value="evaluator" />
          <Tab label="Admins" value="admin" />
        </Tabs>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 4, border: '1px solid rgba(30, 61, 89, 0.08)', boxShadow: '0 8px 30px rgba(30, 61, 89, 0.02)' }}>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" p={8}>
            <CircularProgress color="secondary" />
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ py: 2 }}>Name</TableCell>
                <TableCell sx={{ py: 2 }}>Email Address</TableCell>
                <TableCell sx={{ py: 2 }}>Role</TableCell>
                <TableCell sx={{ py: 2 }}>Status</TableCell>
                <TableCell sx={{ py: 2 }} align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 8, color: 'text.secondary' }}>
                    No {tabVal}s found. Click "Create User" to add one.
                  </TableCell>
                </TableRow>
              ) : (
                users.map((u) => (
                  <TableRow key={u._id || u.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell 
                      onClick={() => handleOpenHistory(u)} 
                      sx={{ 
                        fontWeight: 600, 
                        color: '#1e3d59', 
                        py: 2, 
                        cursor: 'pointer',
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': { 
                          color: '#ff9100', 
                          textDecoration: 'underline' 
                        } 
                      }}
                    >
                      {u.name}
                    </TableCell>
                    <TableCell sx={{ color: '#5c6b73', py: 2 }}>{u.email}</TableCell>
                    <TableCell sx={{ textTransform: 'capitalize', color: '#1e3d59', py: 2 }}>{u.role}</TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Chip 
                        label={u.enabled !== false ? 'Active' : 'Disabled'} 
                        size="small" 
                        sx={{ 
                          fontWeight: 800,
                          fontSize: '0.725rem',
                          height: 22,
                          backgroundColor: u.enabled !== false ? 'rgba(46, 125, 50, 0.08)' : 'rgba(211, 47, 47, 0.08)',
                          color: u.enabled !== false ? '#2e7d32' : '#d32f2f',
                          border: '1px solid rgba(0,0,0,0.01)'
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ py: 1.5 }}>
                      <IconButton 
                        onClick={() => handleToggleStatus(u)} 
                        size="small" 
                        sx={{ 
                          mr: 1,
                          backgroundColor: u.enabled !== false ? 'rgba(255, 145, 0, 0.08)' : 'rgba(46, 125, 50, 0.08)',
                          color: u.enabled !== false ? '#ff9100' : '#2e7d32',
                          '&:hover': {
                            backgroundColor: u.enabled !== false ? 'rgba(255, 145, 0, 0.15)' : 'rgba(46, 125, 50, 0.15)'
                          }
                        }}
                        title={u.enabled !== false ? 'Disable User' : 'Enable User'}
                      >
                        {u.enabled !== false ? <BlockIcon fontSize="small" /> : <CheckCircleIcon fontSize="small" />}
                      </IconButton>
                      <IconButton 
                        onClick={() => navigate(`/admin/users/${u._id || u.id}/edit`)} 
                        size="small" 
                        sx={{ 
                          mr: 1,
                          backgroundColor: 'rgba(30, 61, 89, 0.06)',
                          color: '#1e3d59',
                          '&:hover': {
                            backgroundColor: 'rgba(30, 61, 89, 0.12)'
                          }
                        }}
                        title="Edit User"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton 
                        onClick={() => handleDelete(u._id || u.id)} 
                        size="small" 
                        sx={{ 
                          backgroundColor: 'rgba(211, 47, 47, 0.06)',
                          color: '#d32f2f',
                          '&:hover': {
                            backgroundColor: 'rgba(211, 47, 47, 0.12)'
                          }
                        }}
                        title="Delete User"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* User History Dialog */}
      <Dialog 
        open={historyOpen} 
        onClose={() => setHistoryOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, p: 1 }
        }}
      >
        {selectedUser && (
          <>
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59' }}>
                User History Audit: {selectedUser.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Role: <Chip label={selectedUser.role} size="small" sx={{ textTransform: 'capitalize', fontWeight: 800 }} />
              </Typography>
            </DialogTitle>
            
            <DialogContent dividers sx={{ borderColor: 'rgba(30, 61, 89, 0.08)', py: 3 }}>
              {historyLoading ? (
                <Box display="flex" justifyContent="center" alignItems="center" py={6}>
                  <CircularProgress color="secondary" />
                  <Typography variant="body2" sx={{ ml: 2, color: 'text.secondary' }}>Loading history records...</Typography>
                </Box>
              ) : historyData.length === 0 ? (
                <Box sx={{ py: 6, textAlign: 'center', color: '#5c6b73', fontWeight: 500 }}>
                  No historical activity found for this {selectedUser.role}.
                </Box>
              ) : (
                <>
                  {selectedUser.role === 'mentor' && (
                    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid rgba(30, 61, 89, 0.08)', borderRadius: 3 }}>
                      <Table size="small">
                        <TableHead sx={{ backgroundColor: 'rgba(30, 61, 89, 0.02)' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Task Title</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Difficulty</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Deadline</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }} align="right">Assigned Students</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }} align="right">Created At</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {historyData.map((task) => (
                            <TableRow key={task._id} hover>
                              <TableCell sx={{ fontWeight: 600, color: '#1e3d59', py: 1.5 }}>{task.title}</TableCell>
                              <TableCell sx={{ py: 1.5 }}>
                                <Chip 
                                  label={task.difficulty} 
                                  size="small"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.65rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    backgroundColor: 
                                      task.difficulty === 'hard' ? 'rgba(211, 47, 47, 0.08)' :
                                      task.difficulty === 'medium' ? 'rgba(255, 145, 0, 0.08)' :
                                      'rgba(46, 125, 50, 0.08)',
                                    color: 
                                      task.difficulty === 'hard' ? '#d32f2f' :
                                      task.difficulty === 'medium' ? '#ff9100' :
                                      '#2e7d32',
                                  }}
                                />
                              </TableCell>
                              <TableCell sx={{ py: 1.5 }}>{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'None'}</TableCell>
                              <TableCell align="right" sx={{ py: 1.5 }}>{task.assignedStudents?.length || 0}</TableCell>
                              <TableCell align="right" sx={{ py: 1.5 }}>{new Date(task.createdAt).toLocaleDateString()}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}

                  {selectedUser.role === 'evaluator' && (
                    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid rgba(30, 61, 89, 0.08)', borderRadius: 3 }}>
                      <Table size="small">
                        <TableHead sx={{ backgroundColor: 'rgba(30, 61, 89, 0.02)' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Student Name</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Task Title</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }} align="right">Marks</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Grade</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Feedback Comment</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }} align="right">Reviewed At</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {historyData.map((evalItem) => (
                            <TableRow key={evalItem._id} hover>
                              <TableCell sx={{ fontWeight: 600, color: '#1e3d59', py: 1.5 }}>
                                {evalItem.submissionId?.studentId?.name || 'Unknown Student'}
                              </TableCell>
                              <TableCell sx={{ py: 1.5 }}>
                                {evalItem.submissionId?.taskId?.title || 'Unknown Task'}
                              </TableCell>
                              <TableCell align="right" sx={{ fontWeight: 700, color: '#ff9100', py: 1.5 }}>
                                {evalItem.marks}%
                              </TableCell>
                              <TableCell sx={{ fontWeight: 700, color: '#1e3d59', py: 1.5 }}>{evalItem.grade || '-'}</TableCell>
                              <TableCell sx={{ py: 1.5, maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={evalItem.feedback}>
                                {evalItem.feedback || 'No feedback.'}
                              </TableCell>
                              <TableCell align="right" sx={{ py: 1.5 }}>
                                {new Date(evalItem.reviewedAt).toLocaleDateString()}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}

                  {selectedUser.role === 'student' && (
                    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid rgba(30, 61, 89, 0.08)', borderRadius: 3 }}>
                      <Table size="small">
                        <TableHead sx={{ backgroundColor: 'rgba(30, 61, 89, 0.02)' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Task Title</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Submission Material</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Remarks</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }} align="right">Submitted At</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {historyData.map((sub) => {
                            const hasEvaluation = !!sub.evaluation
                            return (
                              <TableRow key={sub._id} hover>
                                <TableCell sx={{ fontWeight: 600, color: '#1e3d59', py: 1.5 }}>
                                  {sub.taskId?.title || 'Unknown Task'}
                                </TableCell>
                                <TableCell sx={{ py: 1.5 }}>
                                  <Box sx={{ display: 'flex', gap: 1 }}>
                                    {sub.fileUrl && (
                                      <Chip 
                                        icon={<AttachmentIcon sx={{ fontSize: '12px !important' }} />}
                                        label="File" 
                                        size="small" 
                                        component="a"
                                        href={sub.fileUrl.startsWith('/uploads/') ? `${import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000'}${sub.fileUrl}` : sub.fileUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        clickable
                                        sx={{ height: 20, fontSize: '0.65rem' }}
                                      />
                                    )}
                                    {sub.projectLink && (
                                      <Chip 
                                        icon={<LinkIcon sx={{ fontSize: '12px !important' }} />}
                                        label="Link" 
                                        size="small" 
                                        component="a"
                                        href={sub.projectLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        clickable
                                        sx={{ height: 20, fontSize: '0.65rem' }}
                                      />
                                    )}
                                  </Box>
                                </TableCell>
                                <TableCell sx={{ py: 1.5, maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={sub.remarks}>
                                  {sub.remarks || '-'}
                                </TableCell>
                                <TableCell sx={{ py: 1.5 }}>
                                  <Chip 
                                    label={hasEvaluation ? 'Evaluated' : 'Pending'} 
                                    size="small"
                                    sx={{
                                      height: 20,
                                      fontSize: '0.65rem',
                                      fontWeight: 800,
                                      backgroundColor: hasEvaluation ? 'rgba(46, 125, 50, 0.08)' : 'rgba(255, 145, 0, 0.08)',
                                      color: hasEvaluation ? '#2e7d32' : '#ff9100',
                                    }}
                                  />
                                </TableCell>
                                <TableCell align="right" sx={{ py: 1.5 }}>
                                  {new Date(sub.submittedAt).toLocaleDateString()}
                                </TableCell>
                              </TableRow>
                            )
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </>
              )}
            </DialogContent>
            
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setHistoryOpen(false)} variant="contained" color="primary" sx={{ borderRadius: 2.5, fontWeight: 700, px: 3 }}>
                Close History
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}
