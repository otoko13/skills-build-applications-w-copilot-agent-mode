import { Link, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <h1 className="display-4 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            A modern multi-tier fitness platform for logging workouts, building
            teams, and tracking progress.
          </p>
          <div className="d-flex gap-3 mt-4">
            <Link className="btn btn-primary btn-lg" to="/features">
              Explore features
            </Link>
            <Link className="btn btn-outline-secondary btn-lg" to="/api">
              View API
            </Link>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h4">Ready to get moving?</h2>
              <p className="text-muted mb-0">
                React 19 powers the frontend while Express and MongoDB support the
                backend services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeaturesPage() {
  return (
    <div className="container py-5">
      <h1 className="display-6 fw-bold mb-4">Features</h1>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Activity logging</h2>
              <p className="text-muted mb-0">Track workouts and milestones in one place.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Team challenges</h2>
              <p className="text-muted mb-0">Create competitions and motivate your crew.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Leaderboards</h2>
              <p className="text-muted mb-0">See who is leading the pack at a glance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ApiPage() {
  return (
    <div className="container py-5">
      <h1 className="display-6 fw-bold mb-4">API</h1>
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <p className="text-muted">
            The frontend connects to the Express backend running on port 8000.
          </p>
          <ul>
            <li>/api/health</li>
            <li>/</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            OctoFit Tracker
          </Link>
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link" to="/features">
              Features
            </NavLink>
            <NavLink className="nav-link" to="/api">
              API
            </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/api" element={<ApiPage />} />
      </Routes>
    </>
  )
}

export default App
