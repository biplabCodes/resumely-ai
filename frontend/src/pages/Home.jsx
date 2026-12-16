
import { Link } from 'react-router-dom'
import Navbar from '../Navbar'

function Home() {
  return (
    <div className="app">
      <Navbar brandName="Resumely AI" />

      <main className="home-page">

        {/* Hero Section */}
        <section className="home-hero">

          <div className="hero-content">
            <span className="hero-badge">
              ✨ AI-powered Resume Intelligence
            </span>

            <h1>
              Your Next Career Move
              <span> Starts With a Better Resume.</span>
            </h1>

            <p>
              Stop guessing. Start improving.
              Analyze your resume with AI, discover missing skills,
              and understand how well you match your dream job.
            </p>

            <div className="home-actions">
              <Link to="/register" className="hero-primary-btn">
                Get Started Free →
              </Link>

              <Link to="/about" className="hero-secondary-btn">
                Explore Features
              </Link>
            </div>

            <div className="hero-trust">
              <span>✓ AI-powered analysis</span>
              <span>✓ Instant feedback</span>
              <span>✓ Skill gap insights</span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="hero-visual">
            <div className="preview-window">

              <div className="preview-header">
                <div className="preview-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>Resumely AI Dashboard</span>
              </div>

              <div className="preview-body">
                <div className="preview-welcome">
                  <div>
                    <small>YOUR CAREER OVERVIEW</small>
                    <h3>Resume Analysis</h3>
                  </div>
                  <span className="preview-icon">✦</span>
                </div>

                <div className="preview-score">
                  <div className="score-circle">
                    <div>
                      <strong>85%</strong>
                      <small>Match Score</small>
                    </div>
                  </div>

                  <div className="score-description">
                    <strong>Great Match!</strong>
                    <p>
                      Your resume matches most of the
                      job requirements.
                    </p>
                  </div>
                </div>

                <div className="preview-skills">
                  <h4>Skill Overview</h4>

                  <div className="skill-row">
                    <span>React.js</span>
                    <span className="skill-good">Matched ✓</span>
                  </div>

                  <div className="skill-row">
                    <span>JavaScript</span>
                    <span className="skill-good">Matched ✓</span>
                  </div>

                  <div className="skill-row">
                    <span>Node.js</span>
                    <span className="skill-missing">Needs improvement</span>
                  </div>
                </div>

                <div className="preview-tip">
                  ✨ Keep improving. Your next opportunity is closer.
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <span>✦</span>
              <div>
                <strong>AI Analysis</strong>
                <small>Smart resume insights</small>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <span>✓</span>
              <div>
                <strong>Skill Matching</strong>
                <small>Know your strengths</small>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="home-features">
          <div className="section-heading">
            <span>WHY RESUMELY AI?</span>
            <h2>Everything you need to improve your resume</h2>
            <p>
              Get useful insights and actionable feedback
              before applying for your next opportunity.
            </p>
          </div>

          <div className="feature-grid">

            <article className="feature-card">
              <div className="feature-icon">📄</div>
              <h3>Resume Analysis</h3>
              <p>
                Upload your PDF resume and receive an AI-powered
                evaluation of your professional profile.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Job Matching</h3>
              <p>
                Compare your resume with a job description
                and understand your skill compatibility.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Skill Gap Insights</h3>
              <p>
                Identify missing skills and discover
                opportunities to improve your profile.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Actionable Suggestions</h3>
              <p>
                Receive practical recommendations to
                make your resume stronger.
              </p>
            </article>

          </div>
        </section>

        {/* CTA */}
        <section className="home-cta">
          <span>YOUR CAREER JOURNEY STARTS HERE</span>
          <h2>Ready to make your resume stand out?</h2>
          <p>
            Create your free account and discover what
            your resume can do better.
          </p>
          <Link to="/register">Start Analyzing Your Resume →</Link>
        </section>

        {/* Footer */}
        <footer className="home-footer">
          <strong>Resumely AI</strong>
          <p>Build a stronger resume. Move your career forward.</p>
          <span>© 2026 Resumely AI. All rights reserved.</span>
        </footer>

      </main>
    </div>
  )
}

export default Home
