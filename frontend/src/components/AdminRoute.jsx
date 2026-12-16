
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AdminRoute() {
  const { user, token } = useAuth()

  // Check whether the user is logged in
  if (!user || !token) {
    return <Navigate to="/login" replace />
  }

  // Only admins can access admin pages
  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

export default AdminRoute
