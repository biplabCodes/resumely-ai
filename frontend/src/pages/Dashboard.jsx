
import { useState } from 'react'
import { Navigate } from 'react-router-dom'

import '../App.css'
import Navbar from '../Navbar'
import Results from '../Results'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { token, user } = useAuth()

  // Redirect administrators to their own dashboard
  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  const [resume, setResume] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [analysis, setAnalysis] = useState(null)

  function handleFileChange(event) {
    const selectedFile = event.target.files[0]

    if (!selectedFile) return

    if (selectedFile.type !== 'application/pdf') {
      setErrorMessage('Please select a PDF file.')
      setResume(null)
      return
    }

    setResume(selectedFile)
    setErrorMessage('')
  }

  async function handleAnalyze() {
    if (!resume) {
      setErrorMessage('Please select your resume first.')
      return
    }

    if (!jobDescription.trim()) {
      setErrorMessage('Please enter a job description.')
      return
    }

    try {
      setLoading(true)
      setErrorMessage('')
      setAnalysis(null)

      const formData = new FormData()
      formData.append('resume', resume)
      formData.append('jobDescription', jobDescription)

      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Resume analysis failed.')
      }

      if (!data.analysis) {
        throw new Error('The server did not return analysis results.')
      }

      setAnalysis(data.analysis)
    } catch (error) {
      setErrorMessage(
        error.message || 'Something went wrong. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  if (analysis) {
    return (
      <div className="app">
        <Navbar brandName="Resumely AI" />

        <Results
          analysis={analysis}
          onBack={() => setAnalysis(null)}
        />
      </div>
    )
  }

  return (
    <div className="app dashboard-page">
      <Navbar brandName="Resumely AI" />

      <main className="dashboard-container">
        <section className="dashboard-heading">
          <div>
            <span className="dashboard-eyebrow">
              AI RESUME ANALYZER
            </span>

            <h1>
              Welcome back{user?.name ? `, ${user.name}` : ''}!
            </h1>

            <p>
              Let's make your resume stronger and help you move
              closer to your dream job.
            </p>
          </div>

          <div className="dashboard-status">
            <span className="status-dot"></span>
            AI Analyzer Ready
          </div>
        </section>

        <section className="dashboard-workspace">
          <div className="dashboard-panel upload-panel">
            <div className="panel-heading">
              <div className="panel-icon">📄</div>

              <div>
                <h2>Upload Your Resume</h2>
                <p>Start by uploading your resume in PDF format.</p>
              </div>
            </div>

            <label
              htmlFor="resume-upload"
              className="upload-dropzone"
            >
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
              />

              <div className="upload-icon">↑</div>

              <h3>
                {resume ? 'Resume selected!' : 'Choose your PDF resume'}
              </h3>

              <p>
                {resume
                  ? resume.name
                  : 'Click here to browse files from your computer'}
              </p>

              <span className="upload-format">
                PDF FILES ONLY
              </span>
            </label>

            <div className="upload-tip">
              <span>💡</span>
              <p>
                Tip: Use a clear, updated resume for better analysis.
              </p>
            </div>
          </div>

          <div className="dashboard-panel description-panel">
            <div className="panel-heading">
              <div className="panel-icon">💼</div>

              <div>
                <h2>Job Description</h2>
                <p>Paste the job details you want to apply for.</p>
              </div>
            </div>

            <textarea
              className="job-description-input"
              placeholder="Paste the complete job description here...

Example:
We are looking for a Junior Full Stack Developer with knowledge of React, Node.js, Express, MongoDB and REST APIs..."
              value={jobDescription}
              onChange={(event) =>
                setJobDescription(event.target.value)
              }
              rows={10}
            />

            <div className="description-footer">
              <span>{jobDescription.length} characters</span>
              <span>More details help provide better matching.</span>
            </div>
          </div>
        </section>

        {errorMessage && (
          <p className="error-message">{errorMessage}</p>
        )}

        <section className="dashboard-action">
          <div>
            <h3>Ready to analyze your resume?</h3>
            <p>
              Our AI will compare your resume with the job description.
            </p>
          </div>

          <button
            className="analyze-button"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? 'Analyzing...' : '✦ Analyze My Resume'}
          </button>
        </section>

        {loading && (
          <div className="dashboard-loading">
            <div className="loading-spinner"></div>
            <p>AI is reviewing your resume. Please wait...</p>
          </div>
        )}

        <p className="dashboard-disclaimer">
          Your analysis is an AI-generated estimate and does not
          guarantee job selection.
        </p>
      </main>
    </div>
  )
}

export default Dashboard
