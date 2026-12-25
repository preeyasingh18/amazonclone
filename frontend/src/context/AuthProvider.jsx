import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'
import * as api from '../services/api'

// Holds the login state for the whole app.
// main.jsx wraps <App /> in this, so every page can call useAuth().
function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // When the app first loads, ask the backend "am I already logged in?".
  // The browser sends the login cookie automatically, so a page refresh keeps you logged in.
  useEffect(() => {
    let ignore = false

    api
      .getCurrentUser()
      .then((currentUser) => {
        if (!ignore) setUser(currentUser)
      })
      .catch(() => {
        if (!ignore) setUser(null) // backend unreachable: treat as logged out
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  async function signup(name, email, password) {
    setUser(await api.signup(name, email, password))
  }

  async function login(email, password) {
    setUser(await api.login(email, password))
  }

  async function logout() {
    await api.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
