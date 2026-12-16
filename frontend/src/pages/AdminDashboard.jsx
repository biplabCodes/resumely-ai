
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

function AdminDashboard() {
  const { token } = useAuth()

  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/stats', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Failed to load admin dashboard.')
        }

        setDashboardData(data)
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchAdminStats()
    } else {
      setError('Please login again.')
      setLoading(false)
    }
  }, [token])

  if (loading) {
    return <div className="admin-loading">Loading admin dashboard...</div>
  }

  if (error) {
    return <div className="admin-error">{error}</div>
  }

  const statistics = dashboardData?.statistics || {}

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-label">ADMINISTRATION</p>
          <h1>Admin Dashboard</h1>
          <p>Monitor users and resume analysis activity.</p>
        </div>
      </header>

      <section className="admin-stats">
        <div className="admin-stat-card">
          <span>Total Users</span>
          <h2>{statistics.totalUsers ?? 0}</h2>
          <p>Registered accounts</p>
        </div>

        <div className="admin-stat-card">
          <span>Total Analyses</span>
          <h2>{statistics.totalAnalyses ?? 0}</h2>
          <p>Resume analyses completed</p>
        </div>
      </section>

      <section className="admin-section">
        <h2>Recent Users</h2>

        {dashboardData?.recentUsers?.length > 0 ? (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Registered</th>
                </tr>
              </thead>

              <tbody>
                {dashboardData.recentUsers.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No users found.</p>
        )}
      </section>

      <section className="admin-section">
        <h2>Recent Resume Analyses</h2>

        {dashboardData?.recentAnalyses?.length > 0 ? (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Resume File</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {dashboardData.recentAnalyses.map((analysis) => (
                  <tr key={analysis._id}>
                    <td>{analysis.user?.name || 'Unknown'}</td>
                    <td>{analysis.user?.email || 'N/A'}</td>
                    <td>{analysis.fileName}</td>
                    <td>
                      {new Date(analysis.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No analyses found.</p>
        )}
      </section>
    </div>
  )
}

export default AdminDashboard
