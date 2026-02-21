import { createContext, useContext, useMemo, useState } from 'react'

const AUTH_STORAGE_KEY = 'ai_pm_auth_user'
const AuthContext = createContext(undefined)

function readStoredUser() {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw)
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    return null
  }
}

function saveUser(user) {
  if (typeof window === 'undefined') {
    return
  }

  if (!user) {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    return
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const login = ({ email }) => {
    const nextUser = {
      email,
      name: email.split('@')[0],
    }

    setUser(nextUser)
    saveUser(nextUser)
    return nextUser
  }

  const register = ({ name, email }) => {
    const nextUser = {
      email,
      name,
    }

    setUser(nextUser)
    saveUser(nextUser)
    return nextUser
  }

  const logout = () => {
    setUser(null)
    saveUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
