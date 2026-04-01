import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Compass, Plus } from 'lucide-react';
import SpotList from './components/SpotList';
import SpotForm from './components/SpotForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <nav className="navbar">
          <div className="container nav-content">
            <Link to="/" className="logo">
              <Compass size={32} />
              <span>TouristSpot</span>
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/add" className="btn btn-primary">
                <Plus size={18} />
                Add New Spot
              </Link>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<SpotList />} />
            <Route path="/add" element={<SpotForm />} />
            <Route path="/edit/:id" element={<SpotForm />} />
          </Routes>
        </main>

        <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)', borderTop: '1px solid #e2e8f0' }}>
          <p>&copy; 2026 TouristSpot Management System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
