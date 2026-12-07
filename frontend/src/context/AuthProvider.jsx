import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'

import AuthContext from './AuthContext'
import authService from '../services/authService'

// Reusable PHP session verification.
async function fetchAdminSession() {
  const response = await authService.getCurrentAdmin()

  return response.authenticated ? response.admin : null
}

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  // Verify the existing PHP session when the application starts.
  useEffect(() => {
    let isMounted = true

    const verifySession = async () => {
      try {
        const currentAdmin = await fetchAdminSession()

        if (isMounted) {
          setAdmin(currentAdmin)
        }
      } catch (error) {
        if (!isMounted) return

        setAdmin(null)

        if (error.response?.status !== 401) {
          setAuthError('Unable to verify your admin session.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    verifySession()

    return () => {
      isMounted = false
    }
  }, [])

  // Refresh the current authentication session.
  const refreshAuth = useCallback(async () => {
    setIsLoading(true)
    setAuthError(null)

    try {
      const currentAdmin = await fetchAdminSession()

      setAdmin(currentAdmin)
      return currentAdmin
    } catch (error) {
      setAdmin(null)

      if (error.response?.status !== 401) {
        setAuthError('Unable to verify your admin session.')
      }

      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Authenticate the administrator.
  const login = useCallback(async (email, password) => {
    setAuthError(null)

    const response = await authService.login(email, password)

    if (response.success) {
      setAdmin(response.admin)
    }

    return response
  }, [])

  // End the PHP session.
  const logout = useCallback(async () => {
    setAuthError(null)

    const response = await authService.logout()

    if (response.success) {
      setAdmin(null)
    }

    return response
  }, [])

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      isLoading,
      authError,
      login,
      logout,
      refreshAuth,
    }),
    [admin, isLoading, authError, login, logout, refreshAuth],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
