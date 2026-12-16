
function Results({ analysis, onBack }) {
  const score = Math.max(
    0,
    Math.min(100, Number(analysis.score) || 0),
  )

  const sections = [
    {
      title: 'Matching Skills',
      items: analysis.matchingSkills,
      icon: '✓',
      type: 'matching',
      tag: 'Great!',
    },
    {
      title: 'Missing Skills',
      items: analysis.missingSkills,
      icon: '!',
      type: 'missing',
      tag: 'Needs Work',
    },
    {
      title: 'Resume Strengths',
      items: analysis.strengths,
      icon: '★',
      type: 'strengths',
      tag: 'Well Done!',
    },
    {
      title: 'Areas to Improve',
      items: analysis.improvements,
      icon: '↗',
      type: 'improvements',
      tag: 'Focus Here',
    },
    {
      title: 'AI Recommendations',
      items: analysis.recommendations,
      icon: '✦',
      type: 'recommendations',
      tag: 'Pro Tips',
    },
  ]

  function ResultCard({ section }) {
    const items = Array.isArray(section.items) ? section.items : []

    return (
      <section className={`modern-result-card ${section.type}`}>
        <div className="modern-card-heading">
          <div className="modern-card-title">
            <span className="modern-card-icon">{section.icon}</span>
            <h3>{section.title}</h3>
          </div>

          <span className="modern-card-tag">{section.tag}</span>
        </div>

        {items.length > 0 ? (
          <ul>
            {items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="modern-empty">No information provided.</p>
        )}
      </section>
    )
  }

  return (
    <main className="modern-results">
      <button className="modern-back-button" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <header className="modern-results-heading">
        <span className="modern-report-label">AI ANALYSIS REPORT</span>
        <h1>Your Resume Analysis</h1>
        <p>Here's how your resume matches the job description.</p>
      </header>

      <section className="modern-score-card">
        <div className="score-trophy">
          <span>🏆</span>
        </div>

        <div className="score-information">
          <span className="modern-score-label">
            YOUR RESUME MATCH SCORE
          </span>

          <h2>{score}%</h2>

          <span className={`score-status ${score >= 80 ? 'excellent' : score >= 60 ? 'good' : 'improve'}`}>
            {score >= 80
              ? '✓ Excellent Match!'
              : score >= 60
                ? '✓ Good Match!'
                : '↗ Needs Improvement'}
          </span>

          <p>
            {score >= 80
              ? 'Your resume aligns very well with this job opportunity.'
              : score >= 60
                ? 'Your resume is a good match. A few improvements can make it stronger.'
                : 'Your resume needs some improvements to better match this opportunity.'}
          </p>
        </div>

        <div
          className="modern-score-circle"
          style={{ '--score-angle': `${score * 3.6}deg` }}
        >
          <div className="modern-score-circle-inner">
            <strong>{score}%</strong>
            <span>Match</span>
          </div>
        </div>
      </section>

      <section className="modern-summary-card">
        <span className="summary-sparkle">✦</span>
        <div>
          <h3>AI Summary</h3>
          <p>{analysis.summary || 'No summary available.'}</p>
        </div>
      </section>

      <div className="modern-results-grid">
        {sections.map((section) => (
          <ResultCard key={section.type} section={section} />
        ))}
      </div>

      <p className="modern-results-disclaimer">
        ⓘ This score is an AI-generated estimate based on your resume
        and the supplied job description.
      </p>
    </main>
  )
}

export default Results
