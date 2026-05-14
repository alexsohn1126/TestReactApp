import { Link } from 'react-router-dom'
import './App.css'

function About() {
  return (
    <>
      <h1>About</h1>
      <div className="card">
        <p>
          This is a test React app built with Vite and instrumented with Sentry.
        </p>
        <p>
          <Link to="/">← Back to Home</Link>
        </p>
      </div>
    </>
  )
}

export default About
