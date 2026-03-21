import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import './App.css';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

const navItems = [
  { path: '/users',       label: 'Users',       icon: '👤' },
  { path: '/teams',       label: 'Teams',       icon: '🏆' },
  { path: '/activities',  label: 'Activities',  icon: '🏃' },
  { path: '/leaderboard', label: 'Leaderboard', icon: '📊' },
  { path: '/workouts',    label: 'Workouts',    icon: '💪' },
];

function Home() {
  return (
    <div className="container py-4">
      <div className="octofit-hero text-center mb-5">
        <img
          src={`${process.env.PUBLIC_URL}/octofitapp-small.png`}
          alt="OctoFit Tracker"
          height="80"
          className="mb-3"
          style={{ borderRadius: '12px' }}
        />
        <h1>Welcome to OctoFit Tracker</h1>
        <p>Track your fitness activities, manage teams, and compete on the leaderboard.</p>
        <Link to="/activities" className="btn btn-light btn-lg fw-semibold me-2">Get Started</Link>
        <Link to="/leaderboard" className="btn btn-outline-light btn-lg">View Leaderboard</Link>
      </div>

      <div className="row g-4">
        {navItems.map(({ path, label, icon }) => (
          <div className="col-12 col-sm-6 col-lg-4" key={path}>
            <Link to={path} className="feature-card card p-4 d-flex flex-row align-items-center gap-3">
              <span style={{ fontSize: '2rem' }}>{icon}</span>
              <div>
                <h5 className="mb-1 fw-semibold">{label}</h5>
                <p className="mb-0 text-muted small">View {label.toLowerCase()} data</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
            <img
              src={`${process.env.PUBLIC_URL}/octofitapp-small.png`}
              alt="OctoFit Tracker"
              height="38"
            />
            <span className="fw-bold">OctoFit Tracker</span>
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {navItems.map(({ path, label, icon }) => (
                <li className="nav-item" key={path}>
                  <NavLink
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    to={path}
                  >
                    {icon} {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className="container-fluid px-4">
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/users"       element={<Users />} />
          <Route path="/teams"       element={<Teams />} />
          <Route path="/activities"  element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts"    element={<Workouts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
