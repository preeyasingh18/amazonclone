import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { getErrorMessage } from '../services/api'
import './AuthForm.css'

function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  // A message passed along by whoever sent the user here, e.g. the Add to Cart button
  const message = useLocation().state?.message

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Already logged in? There is nothing to do here, go to the home page.
  if (user) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setError('')
    setSubmitting(true)

    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(getErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-card">
      <h1 className="auth-card__title">Log in</h1>

      {message && !error && <p className="auth-card__info">{message}</p>}

      {error && (
        <p className="auth-card__error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Email</span>
          <input
            className="field__input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          <span className="field__label">Password</span>
          <input
            className="field__input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        <button type="submit" className="btn btn--primary auth-card__submit" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="auth-card__switch">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  )
}

export default Login
