import { Link } from 'react-router-dom'
import './App.css'

function About() {
  return (
    <>
      <h1>About</h1>
      <div className="card">
        <p>
          Test description, please change me
        </p>
        <p>
          <Link to="/">← Back to Home</Link>
        </p>
      </div>
    </>
  )
}

export default About