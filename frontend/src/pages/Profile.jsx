
import Navbar from '../Navbar'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

function Profile() {
  const { user } = useAuth()

  return (
    <div className="app">
      <Navbar brandName="Resumely AI" />

      <main className="profile-page">
        <div className="profile-header">
          <span className="profile-label">MY ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account.</p>
        </div>

        <section className="profile-card">
          <div className="profile-avatar">
            {(user?.name || 'U').charAt(0).toUpperCase()}
          </div>

          <h2>{user?.name || 'User'}</h2>
          <p>{user?.email || 'Email not available'}</p>

          <div className="profile-divider"></div>

          <div className="profile-details">
            <div className="profile-detail-item">
              <span>Full Name</span>
              <strong>{user?.name || 'Not available'}</strong>
            </div>

            <div className="profile-detail-item">
              <span>Email Address</span>
              <strong>{user?.email || 'Not available'}</strong>
            </div>
          </div>

          <Link to="/dashboard" className="profile-dashboard-btn">
            Go to Dashboard →
          </Link>
        </section>
      </main>
    </div>
  )
}

export default Profile
