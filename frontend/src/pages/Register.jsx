
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const submitting = useRef(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(event) {
    event.preventDefault()

    // Prevent duplicate requests
    if (submitting.current) return

    submitting.current = true

    try {
      setLoading(true)
      setErrorMessage('')
      setSuccessMessage('')

      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 409) {
          throw new Error(
            'This email is already registered. Please login.'
          )
        }

        throw new Error(data.message || 'Registration failed.')
      }

      if (!data.token || !data.user) {
        throw new Error('Registration response is incomplete.')
      }

      // Automatically log in the new user
      login(data.user, data.token)

      // Show success message
      setSuccessMessage('✓ Account created successfully!')

      // Redirect after showing the message
      setTimeout(() => {
        navigate('/dashboard')
      }, 1500)

    } catch (error) {
      setErrorMessage(error.message)
      submitting.current = false
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-container">
      <div className="auth-card">
        <h1>Create Your Account</h1>
        <p>Join Resumely AI and improve your resume.</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />

          {errorMessage && (
            <p className="error-message">{errorMessage}</p>
          )}

          {successMessage && (
            <p className="success-message" role="status">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !!successMessage}
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  )
}

export default Register
