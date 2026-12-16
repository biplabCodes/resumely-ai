
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

function Navbar({ brandName = 'Resumely AI' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const isAdmin = user?.role === 'admin'

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <h2>{brandName}</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

        {user ? (
          <>
            {isAdmin ? (
              <Link to="/admin" className="admin-nav-link">
                Admin
              </Link>
            ) : (
              <Link to="/dashboard">Dashboard</Link>
            )}

            <Link to="/history">History</Link>
            <Link to="/profile">Profile</Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
