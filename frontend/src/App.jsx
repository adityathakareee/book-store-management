import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Catalogue from './pages/Catalogue';
import Orders from './pages/Orders';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate 60 starry coordinates
    const generatedStars = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 5 + 3}s`
    }));
    setStars(generatedStars);
  }, []);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Failed to parse stored user session', err);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (loading) {
    return (
      <div style={styles.loadingScreen}>
        <div style={styles.spinner}></div>
        <p>Initializing Bookstore...</p>
      </div>
    );
  }

  return (
    <Router>
      <div style={styles.appWrapper}>
        <div className="ambient-bg">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
          {stars.map((star) => (
            <div 
              key={star.id} 
              className="star" 
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          ))}
        </div>
        <Navbar user={user} onLogout={handleLogout} />
        
        <main style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/login" 
              element={user ? <Navigate to="/catalogue" /> : <Login onLoginSuccess={handleLoginSuccess} />} 
            />
            <Route 
              path="/register" 
              element={user ? <Navigate to="/catalogue" /> : <Register onLoginSuccess={handleLoginSuccess} />} 
            />
            <Route path="/catalogue" element={<Catalogue user={user} />} />
            <Route 
              path="/orders" 
              element={user ? <Orders user={user} /> : <Navigate to="/login" />} 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer style={styles.footer} className="glass-card">
          <div className="container" style={styles.footerContainer}>
            <p>&copy; {new Date().getFullYear()} BookNest E-Library. All rights reserved.</p>
            <p style={styles.footerSub}>Powered by React, Express, and MongoDB</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

const styles = {
  appWrapper: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  mainContent: {
    flexGrow: 1,
  },
  loadingScreen: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-secondary)',
    gap: '16px',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid var(--glass-border)',
    borderTopColor: 'var(--accent-primary)',
    borderRadius: '50%',
  },
  footer: {
    padding: '30px 0',
    borderRadius: 0,
    borderLeft: 'none',
    borderRight: 'none',
    borderBottom: 'none',
    textAlign: 'center',
    marginTop: 'auto',
    backgroundColor: 'rgba(13, 18, 34, 0.9)',
  },
  footerContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  footerSub: {
    fontSize: '12px',
    color: 'var(--text-muted)',
  }
};

export default App;
