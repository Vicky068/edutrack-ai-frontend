import React from 'react'
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Divider } from '@mui/material'
import { useSelector } from 'react-redux'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PeopleIcon from '@mui/icons-material/People'
import AssignmentIcon from '@mui/icons-material/Assignment'
import GradeIcon from '@mui/icons-material/Grade'
import AnalyticsIcon from '@mui/icons-material/Analytics'
import PsychologyIcon from '@mui/icons-material/Psychology'
import NotificationsIcon from '@mui/icons-material/Notifications'
import { Link as RouterLink } from 'react-router-dom'

const drawerWidth = 240

export default function Sidebar({ mobileOpen, onClose }) {
  const { user } = useSelector((s) => s.auth)
  const role = user?.role

  let navItems = []
  if (role === 'admin') {
    navItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, to: '/admin' },
      { text: 'Manage Users', icon: <PeopleIcon />, to: '/admin/users' },
      { text: 'View All Tasks', icon: <AssignmentIcon />, to: '/admin/tasks' },
      { text: 'View All Submissions', icon: <AssignmentIcon />, to: '/admin/submissions' },
      { text: 'View All Evaluations', icon: <GradeIcon />, to: '/admin/evaluations' },
      { text: 'Student Performance', icon: <AnalyticsIcon />, to: '/admin/performance' },
      { text: 'AI Insights', icon: <PsychologyIcon />, to: '/admin/ai-insights' },
      { text: 'View Notifications', icon: <NotificationsIcon />, to: '/admin/notifications' },
      { text: 'Dashboard Analytics', icon: <AnalyticsIcon />, to: '/admin/analytics' }
    ]
  } else if (role === 'mentor') {
    navItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, to: '/mentor' },
      { text: 'Students', icon: <PeopleIcon />, to: '/mentor/students' },
      { text: 'Tasks', icon: <AssignmentIcon />, to: '/mentor/tasks' },
      { text: 'Analytics', icon: <AnalyticsIcon />, to: '/mentor/analytics' }
    ]
  } else if (role === 'evaluator') {
    navItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, to: '/evaluator' },
      { text: 'Submissions', icon: <AssignmentIcon />, to: '/evaluator/pending' },
      { text: 'Evaluation History', icon: <GradeIcon />, to: '/evaluator/evaluations' }
    ]
  } else if (role === 'student') {
    navItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, to: '/student' },
      { text: 'Assigned Tasks', icon: <AssignmentIcon />, to: '/student/tasks' },
      { text: 'Submission History', icon: <GradeIcon />, to: '/student/submissions' },
      { text: 'AI Study Suggestions', icon: <PsychologyIcon />, to: '/student/ai-suggestions' },
      { text: 'Analytics', icon: <AnalyticsIcon />, to: '/student/analytics' }
    ]
  }

  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem button key={item.text} component={RouterLink} to={item.to} onClick={onClose}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </div>
  )

  return (
    <nav aria-label="mailbox folders">
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' }
        }}
        open
      >
        {drawer}
      </Drawer>
    </nav>
  )
}

