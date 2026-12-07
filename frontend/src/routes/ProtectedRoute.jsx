
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  // Wait until the PHP session verification is complete.
  if (isLoading) {
    return (
      <div className="auth-loading" role="status" aria-live="polite">
        Checking authentication...
      </div>
    )
  }

  // Redirect visitors who are not logged in.
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    )
  }

  // Render the requested protected page.
  return <Outlet />
}

export default ProtectedRoute