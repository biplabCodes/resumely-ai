
import { Link } from 'react-router-dom'
import Navbar from '../Navbar'

function About() {
  const features = [
    {
      icon: '✦',
      title: 'AI Resume Analysis',
      description:
        'Get an intelligent evaluation of your resume with an AI-powered analysis and an overall match score.',
    },
    {
      icon: '◎',
      title: 'Job Description Matching',
      description:
        'Compare your resume with job descriptions and understand how closely your profile matches the role.',
    },
    {
      icon: '⌘',
      title: 'Skill Gap Identification',
      description:
        'Discover missing technical skills and understand what employers are looking for.',
    },
    {
      icon: '↗',
      title: 'Improvement Suggestions',
      description:
        'Receive practical recommendations to make your resume stronger and more effective.',
    },
    {
      icon: '▤',
      title: 'Analysis History',
      description:
        'Access your previous resume analyses and revisit your results whenever you need them.',
    },
    {
      icon: '✓',
      title: 'Personalized Insights',
      description:
        'Understand your strengths and get guidance to improve your career readiness.',
    },
  ]

  const steps = [
    {
      number: '01',
      icon: '✦',
      title: 'Upload Your Resume',
      description:
        'Upload your resume in PDF format to begin your AI-powered analysis.',
    },
    {
      number: '02',
      icon: '⌕',
      title: 'AI Analyzes Your Resume',
      description:
        'Our AI examines your skills, experience and compares them with your target job.',
    },
    {
      number: '03',
      icon: '↗',
      title: 'Get Your Results',
      description:
        'Explore your match score, missing skills, strengths and personalized recommendations.',
    },
  ]

  return (
    <div className="app">
      <Navbar brandName="Resumely AI" />

      <main className="about-page">

        {/* Hero Section */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-eyebrow">
              ✦ YOUR AI-POWERED CAREER PARTNER
            </span>

            <h1>
              We build the AI that
              <br />
              <span>builds your career future.</span>
            </h1>

            <p>
              We're here to make your job search smarter.
              Resumely AI helps you understand your resume,
              discover skill gaps and prepare for better
              career opportunities.
            </p>

            <Link to="/register" className="about-primary-btn">
              Get Started Free <span>→</span>
            </Link>

            <div className="about-hero-note">
              <span>✓</span> Smarter resumes. Better opportunities.
            </div>
          </div>

          <div className="about-hero-decoration">
            <div className="about-decoration-circle circle-one"></div>
            <div className="about-decoration-circle circle-two"></div>
            <div className="about-decoration-dots"></div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="about-mission">
          <div className="about-mission-card">
            <span className="about-section-label">OUR MISSION</span>

            <h2>
              Helping people turn
              <span> potential into opportunity.</span>
            </h2>

            <p>
              We believe every job seeker deserves a fair
              opportunity to present their skills and
              experience. Our mission is to make resume
              improvement easier through accessible AI
              technology.
            </p>

            <p>
              Resumely AI gives you meaningful insights
              into your resume so you can understand your
              strengths, improve your skills and move
              forward with confidence.
            </p>

            <Link to="/register" className="about-text-link">
              Start your journey <span>→</span>
            </Link>
          </div>

          <div className="about-mission-visual">
            <div className="mission-visual-content">
              <div className="mission-document">
                <div className="mission-document-header">
                  <span>RESUME ANALYSIS</span>
                  <span className="mission-check">✓</span>
                </div>

                <div className="mission-document-line long"></div>
                <div className="mission-document-line medium"></div>
                <div className="mission-document-line short"></div>

                <div className="mission-score">
                  <div>
                    <strong>85%</strong>
                    <span>Resume Match</span>
                  </div>
                  <span className="mission-score-icon">↗</span>
                </div>

                <div className="mission-document-line long"></div>
                <div className="mission-document-line medium"></div>
              </div>

              <div className="mission-floating-star">✦</div>
              <div className="mission-floating-check">✓</div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="about-how">
          <div className="about-section-heading">
            <span className="about-section-label">SIMPLE PROCESS</span>
            <h2>How It Works</h2>
            <p>
              Three simple steps to understand and improve
              your resume.
            </p>
          </div>

          <div className="about-steps">
            {steps.map((step) => (
              <div className="about-step-card" key={step.number}>
                <span className="about-step-number">
                  {step.number}
                </span>

                <div className="about-step-icon">
                  {step.icon}
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>

                <div className="about-step-decoration">
                  {step.icon}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="about-features">
          <div className="about-section-heading">
            <span className="about-section-label">
              POWERFUL CAPABILITIES
            </span>
            <h2>Everything You Need to Improve Your Resume</h2>
            <p>
              Powerful AI features designed to help you
              understand your resume and prepare for your
              next opportunity.
            </p>
          </div>

          <div className="about-feature-grid">
            {features.map((feature) => (
              <article className="about-feature-card" key={feature.title}>
                <div className="about-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="about-cta">
          <span>YOUR NEXT OPPORTUNITY STARTS HERE</span>

          <h2>
            Ready to build a stronger resume?
          </h2>

          <p>
            Let AI help you discover your potential and
            take the next step in your career.
          </p>

          <Link to="/register" className="about-cta-btn">
            Analyze Your Resume <span>→</span>
          </Link>
        </section>

      </main>
    </div>
  )
}

export default About
