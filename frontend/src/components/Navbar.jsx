import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, LogOut, LogIn, UserPlus, Compass, Home as HomeIcon, ShoppingBag } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav} className="glass-card">
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          <BookOpen size={26} className="text-gold" />
          <span style={styles.logoText}>BookNest<span className="text-gold"> E-Library</span></span>
        </Link>
        
        <div style={styles.links}>
          <Link 
            to="/" 
            style={{
              ...styles.link,
              color: isActive('/') ? 'var(--accent-primary)' : 'var(--text-secondary)'
            }}
          >
            <HomeIcon size={18} />
            <span>Home</span>
          </Link>
          
          <Link 
            to="/catalogue" 
            style={{
              ...styles.link,
              color: isActive('/catalogue') ? 'var(--accent-primary)' : 'var(--text-secondary)'
            }}
          >
            <Compass size={18} />
            <span>Catalogue</span>
          </Link>

          {user && (
            <Link 
              to="/orders" 
              style={{
                ...styles.link,
                color: isActive('/orders') ? 'var(--accent-primary)' : 'var(--text-secondary)'
              }}
            >
              <ShoppingBag size={18} />
              <span>My Orders</span>
            </Link>
          )}
          
          {user ? (
            <div style={styles.userSection}>
              <div style={styles.userInfo}>
                <div style={styles.userBadge}>{user.username.charAt(0).toUpperCase()}</div>
                <span style={styles.username}>{user.username}</span>
              </div>
              <button onClick={handleLogoutClick} className="btn btn-secondary" style={styles.logoutBtn}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div style={styles.authLinks}>
              <Link 
                to="/login" 
                style={{
                  ...styles.link,
                  color: isActive('/login') ? 'var(--accent-primary)' : 'var(--text-secondary)'
                }}
              >
                <LogIn size={18} />
                <span>Login</span>
              </Link>
              <Link to="/register" className="btn btn-primary" style={styles.registerBtn}>
                <UserPlus size={16} />
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    width: '100%',
    padding: '16px 0',
    borderRadius: 0,
    borderLeft: 'none',
    borderRight: 'none',
    borderTop: 'none',
    backgroundColor: 'rgba(7, 10, 19, 0.85)',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '22px',
    fontWeight: '700',
    fontFamily: 'var(--font-serif)',
  },
  logoText: {
    letterSpacing: '0.5px',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '15px',
    fontWeight: '500',
    padding: '6px 10px',
    borderRadius: 'var(--border-radius-sm)',
    transition: 'var(--transition-fast)',
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderRight: '1px solid var(--glass-border)',
    paddingRight: '16px',
  },
  userBadge: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-primary)',
    color: '#070a13',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '14px',
  },
  username: {
    color: 'var(--text-primary)',
    fontWeight: '500',
    fontSize: '15px',
  },
  logoutBtn: {
    padding: '6px 12px',
    fontSize: '14px',
  },
  authLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  registerBtn: {
    padding: '8px 16px',
    fontSize: '14px',
  }
};

export default Navbar;
