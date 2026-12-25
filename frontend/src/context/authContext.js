import { createContext, useContext } from 'react'

// A "context" is a way to share data with every component
// without passing it down through props at each level.
export const AuthContext = createContext(null)

// Any component can call useAuth() to get:
//   user     -> { id, name, email } when logged in, or null
//   loading  -> true while we are still checking who is logged in
//   signup(), login(), logout()
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return value
}
