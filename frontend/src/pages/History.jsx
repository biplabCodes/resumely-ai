
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Results from '../Results'

function History() {
  const { token } = useAuth()

  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedAnalysis, setSelectedAnalysis] = useState(null)

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch(
          'http://localhost:5000/api/analysis/history',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not load history.')
        }

        setAnalyses(data.analyses || [])
      } catch (error) {
        setErrorMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchHistory()
    } else {
      setErrorMessage('Please login again.')
      setLoading(false)
    }
  }, [token])

  if (selectedAnalysis) {
    return (
      <Results
        analysis={selectedAnalysis}
        onBack={() => setSelectedAnalysis(null)}
      />
    )
  }

  return (
    <main className="history-page">
      <div className="history-container">
        <div className="history-header">
          <h1>Analysis History</h1>
          <p>View your previously analyzed resumes and results.</p>
        </div>

        {loading && <p>Loading your analysis history...</p>}

        {errorMessage && (
          <p className="error-message">{errorMessage}</p>
        )}

        {!loading && !errorMessage && analyses.length === 0 && (
          <div className="history-empty">
            <h2>No analysis history yet</h2>
            <p>Analyze your first resume to see it here.</p>
          </div>
        )}

        {!loading && !errorMessage && analyses.length > 0 && (
          <>
            <p className="history-count">
              Total analyses: {analyses.length}
            </p>

            <div className="history-list">
              {analyses.map((item) => (
                <div className="history-card" key={item._id}>
                  <div>
                    <h3>{item.fileName}</h3>

                    <p>
                      Job: {item.jobDescription?.split('\n')[0]}
                    </p>

                    <p>
                      Date:{' '}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="history-score">
                    <strong>{item.analysis?.score ?? 0}%</strong>
                    <button
                      onClick={() =>
                        setSelectedAnalysis(item.analysis)
                      }
                    >
                      View Results
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default History
