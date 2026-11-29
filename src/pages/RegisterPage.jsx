import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { authErrorMessage } from '../authErrors.js'

function RegisterPage() {
  // 1. Get 'register' instead of login/loginWithGoogle
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const goTo = location.state?.from ?? '/' 
  
  // 2. Add state for the name field
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    // 3. Validate the name length
    if (name.trim().length < 3) {
      setError('Enter your name (at least 3 characters).')
      return
    }

    setBusy(true)
    try {
      // 4. Await register using the trimmed name
      await register(name.trim(), email, password)
      navigate(goTo, { replace: true })
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth-page">
      <form className="card form" onSubmit={handleSubmit}>
        {/* 5. Update the heading */}
        <h2>Create an account</h2>

        {/* 6. Add the Name input field */}
        <label htmlFor="name">Name</label>
        <input 
          id="name" 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)} 
          required 
        />

        <label htmlFor="email">Email</label>
        <input 
          id="email" 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />

        <label htmlFor="password">Password</label>
        <input 
          id="password" 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />

        {error && <p className="field-error" role="alert">{error}</p>}

        {/* 7. Update button text and drop the Google button */}
        <button type="submit" className="btn" disabled={busy}>
          {busy ? 'Creating...' : 'Register'}
        </button>

        {/* 8. Update the redirect link at the bottom */}
        <p className="muted">
          Already registered? <Link to="/login" state={location.state}>Log in</Link>
        </p>
      </form>
    </section>
  )
}

export default RegisterPage