import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Star, ShieldCheck, Zap, Award } from 'lucide-react';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/books')
      .then((res) => res.json())
      .then((data) => {
        // Sort by rating desc and pick top 3
        const sorted = [...data].sort((a, b) => b.rating - a.rating).slice(0, 3);
        setFeaturedBooks(sorted);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero} className="container">
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <Award size={14} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
            <span>Premium Indian Bookstore</span>
          </div>
          <h1 style={styles.heroTitle}>
            Discover Your Next <br />
            <span className="text-gold">Great Adventure</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Explore our hand-picked masterpieces, from classic fiction to deep biographical memoirs. Find books at the best prices with instant checkout.
          </p>
          <div style={styles.heroActions}>
            <Link to="/catalogue" className="btn btn-primary" style={styles.heroBtn}>
              <span>Browse Catalogue</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-secondary" style={styles.heroBtnSec}>
              Join Readers Club
            </Link>
          </div>
        </div>
        
        {/* Floating book cards mockup */}
        <div style={styles.heroVisual}>
          <div style={{ ...styles.visualCard, animation: 'float 6s ease-in-out infinite' }} className="glass-card">
            <img 
              src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80" 
              alt="Featured Novel" 
              style={styles.visualImg} 
            />
            <div style={styles.visualCardBadge}>
              <Star size={12} fill="var(--accent-primary)" stroke="none" />
              <span>4.9 Star Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={styles.featuresBg}>
        <div className="container" style={styles.features}>
          <div style={styles.featureItem} className="glass-card">
            <div style={styles.iconCircle}>
              <BookOpen size={24} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
            </div>
            <h3 style={styles.featureTitle}>Curated Titles</h3>
            <p style={styles.featureText}>Hand-picked selections from literary experts spanning diverse genres.</p>
          </div>
          <div style={styles.featureItem} className="glass-card">
            <div style={styles.iconCircle}>
              <Zap size={24} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
            </div>
            <h3 style={styles.featureTitle}>Instant Checkout</h3>
            <p style={styles.featureText}>Place orders instantly via UPI or Card with our secure payment pipeline.</p>
          </div>
          <div style={styles.featureItem} className="glass-card">
            <div style={styles.iconCircle}>
              <ShieldCheck size={24} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
            </div>
            <h3 style={styles.featureTitle}>Secure Database</h3>
            <p style={styles.featureText}>Advanced MongoDB transaction storage securing credentials and transaction history.</p>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="container" style={styles.featuredSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Featured Masterpieces</h2>
          <Link to="/catalogue" style={styles.sectionLink}>
            <span>View All Catalogue</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div style={styles.loading}>Loading featured books...</div>
        ) : featuredBooks.length > 0 ? (
          <div className="grid-cols-responsive">
            {featuredBooks.map((book) => (
              <div key={book._id} style={styles.bookCard} className="glass-card">
                <div style={styles.imgWrapper}>
                  <img src={book.imageUrl} alt={book.title} style={styles.bookImg} />
                  <div style={styles.bookGenre}>{book.genre}</div>
                </div>
                <div style={styles.bookInfo}>
                  <h3 style={styles.bookTitle}>{book.title}</h3>
                  <p style={styles.bookAuthor}>by {book.author}</p>
                  <div style={styles.ratingPrice}>
                    <div style={styles.rating}>
                      <Star size={14} fill="var(--accent-primary)" stroke="none" />
                      <span style={{ fontSize: '14px', fontWeight: '600' }}>{book.rating}</span>
                    </div>
                    <span style={styles.price}>₹{book.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.loading}>No books available. Please seed the database first!</div>
        )}
      </section>
    </div>
  );
};

const styles = {
  page: {
    paddingBottom: '80px',
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    alignItems: 'center',
    gap: '60px',
    paddingTop: '60px',
    paddingBottom: '80px',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    backgroundColor: 'var(--accent-glow)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    borderRadius: '100px',
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--accent-primary)',
    marginBottom: '20px',
  },
  heroTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '52px',
    fontWeight: '700',
    lineHeight: '1.15',
    marginBottom: '24px',
  },
  heroSubtitle: {
    fontSize: '18px',
    color: 'var(--text-secondary)',
    marginBottom: '36px',
    maxWidth: '540px',
  },
  heroActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  heroBtn: {
    padding: '14px 28px',
    borderRadius: 'var(--border-radius-sm)',
    fontWeight: '600',
  },
  heroBtnSec: {
    padding: '14px 28px',
    borderRadius: 'var(--border-radius-sm)',
    fontWeight: '600',
  },
  heroVisual: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  visualCard: {
    padding: '20px',
    maxWidth: '320px',
    position: 'relative',
    transition: 'var(--transition-smooth)',
  },
  visualImg: {
    width: '100%',
    borderRadius: '8px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
    display: 'block',
  },
  visualCardBadge: {
    position: 'absolute',
    bottom: '36px',
    right: '-16px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '8px',
    padding: '8px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: '600',
    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
  },
  featuresBg: {
    backgroundColor: 'var(--bg-secondary)',
    borderTop: '1px solid var(--glass-border)',
    borderBottom: '1px solid var(--glass-border)',
    padding: '60px 0',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
  },
  featureItem: {
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    transition: 'var(--transition-smooth)',
  },
  iconCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-glow)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: '20px',
    fontWeight: '600',
  },
  featureText: {
    color: 'var(--text-secondary)',
    fontSize: '15px',
  },
  featuredSection: {
    paddingTop: '80px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '40px',
  },
  sectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '32px',
    fontWeight: '700',
  },
  sectionLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--accent-primary)',
    fontWeight: '600',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: 'var(--text-secondary)',
  },
  bookCard: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    transition: 'var(--transition-smooth)',
  },
  imgWrapper: {
    position: 'relative',
    paddingTop: '125%', // 4:5 Aspect Ratio
    overflow: 'hidden',
    backgroundColor: 'var(--bg-tertiary)',
  },
  bookImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'var(--transition-smooth)',
  },
  bookGenre: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    backgroundColor: 'rgba(17, 24, 39, 0.85)',
    border: '1px solid var(--glass-border)',
    color: 'var(--accent-primary)',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: '600',
  },
  bookInfo: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  bookTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '6px',
    color: 'var(--text-primary)',
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  bookAuthor: {
    color: 'var(--text-secondary)',
    fontSize: '14px',
    marginBottom: '16px',
  },
  ratingPrice: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    color: 'var(--accent-primary)',
  },
  price: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--text-primary)',
  }
};

export default Home;
