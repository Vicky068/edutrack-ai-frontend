import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import RoleGuard from './components/RoleGuard'
import DashboardLayout from './components/DashboardLayout'

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import UserList from './pages/admin/UserList'
import CreateUser from './pages/admin/CreateUser'
import EditUser from './pages/admin/EditUser'
import AdminTasks from './pages/admin/AdminTasks'
import AdminSubmissions from './pages/admin/AdminSubmissions'
import AdminEvaluations from './pages/admin/AdminEvaluations'
import AdminPerformance from './pages/admin/AdminPerformance'
import AdminAIInsights from './pages/admin/AdminAIInsights'
import AdminNotifications from './pages/admin/AdminNotifications'

// Mentor pages
import MentorDashboard from './pages/mentor/MentorDashboard'
import MentorAnalytics from './pages/mentor/MentorAnalytics'
import TaskList from './pages/mentor/TaskList'
import CreateTask from './pages/mentor/CreateTask'
import EditTask from './pages/mentor/EditTask'
import MentorStudentList from './pages/mentor/StudentList'

// Evaluator pages
import EvaluatorDashboard from './pages/evaluator/EvaluatorDashboard'
import EvaluationDashboard from './pages/evaluator/EvaluationDashboard'
import FeedbackForm from './pages/evaluator/FeedbackForm'
import EvaluationManagement from './pages/evaluator/EvaluationManagement'

// Student pages
import StudentDashboard from './pages/student/StudentDashboard'
import StudentAnalytics from './pages/student/StudentAnalytics'
import Tasks from './pages/student/Tasks'
import SubmitAssignment from './pages/student/SubmitAssignment'
import AssignmentHistory from './pages/student/AssignmentHistory'
import UploadAssignment from './pages/student/UploadAssignment'
import AISuggestions from './pages/student/AISuggestions'

// Public landing
import LandingPage from './pages/LandingPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Navigate to="/login" replace />} />

        {/* Admin Routes */}
        <Route path="admin" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminDashboard /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/dashboard" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminDashboard /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/analytics" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminAnalytics /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/users" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><UserList /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/users/create" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><CreateUser /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/users/:id/edit" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><EditUser /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/tasks" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminTasks /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/submissions" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminSubmissions /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/evaluations" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminEvaluations /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/performance" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminPerformance /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/ai-insights" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminAIInsights /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="admin/notifications" element={<ProtectedRoute><RoleGuard allowedRoles={["admin"]}><DashboardLayout><AdminNotifications /></DashboardLayout></RoleGuard></ProtectedRoute>} />

        {/* Mentor Routes */}
        <Route path="mentor" element={<ProtectedRoute><RoleGuard allowedRoles={["mentor"]}><DashboardLayout><MentorDashboard /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="mentor/students" element={<ProtectedRoute><RoleGuard allowedRoles={["mentor"]}><DashboardLayout><MentorStudentList /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="mentor/analytics" element={<ProtectedRoute><RoleGuard allowedRoles={["mentor"]}><DashboardLayout><MentorAnalytics /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="mentor/tasks" element={<ProtectedRoute><RoleGuard allowedRoles={["mentor"]}><DashboardLayout><TaskList /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="mentor/tasks/create" element={<ProtectedRoute><RoleGuard allowedRoles={["mentor"]}><DashboardLayout><CreateTask /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="mentor/tasks/:id/edit" element={<ProtectedRoute><RoleGuard allowedRoles={["mentor"]}><DashboardLayout><EditTask /></DashboardLayout></RoleGuard></ProtectedRoute>} />

        {/* Evaluator Routes */}
        <Route path="evaluator" element={<ProtectedRoute><RoleGuard allowedRoles={["evaluator"]}><DashboardLayout><EvaluatorDashboard /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="evaluator/pending" element={<ProtectedRoute><RoleGuard allowedRoles={["evaluator"]}><DashboardLayout><EvaluationDashboard /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="evaluator/evaluations/:id" element={<ProtectedRoute><RoleGuard allowedRoles={["evaluator"]}><DashboardLayout><FeedbackForm /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="evaluator/evaluations" element={<ProtectedRoute><RoleGuard allowedRoles={["evaluator"]}><DashboardLayout><EvaluationManagement /></DashboardLayout></RoleGuard></ProtectedRoute>} />

        {/* Student Routes */}
        <Route path="student" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><StudentDashboard /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="student/analytics" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><StudentAnalytics /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="student/tasks" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><Tasks /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="student/submit" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><SubmitAssignment /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="student/submissions" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><AssignmentHistory /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="student/submissions/upload" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><UploadAssignment /></DashboardLayout></RoleGuard></ProtectedRoute>} />
        <Route path="student/ai-suggestions" element={<ProtectedRoute><RoleGuard allowedRoles={["student"]}><DashboardLayout><AISuggestions /></DashboardLayout></RoleGuard></ProtectedRoute>} />
      </Route>
    </Routes>
  )
}
