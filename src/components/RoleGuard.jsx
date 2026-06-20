import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function RoleGuard({ allowedRoles = [], children, redirectTo = '/login' }) {
  const user = useSelector((s) => s.auth.user)
  const role = user?.role
  if (!role) return <Navigate to={redirectTo} replace />
  if (!allowedRoles.includes(role)) return <Navigate to="/" replace />
  return children
}
