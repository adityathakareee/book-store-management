import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, X, Calendar, DollarSign, BookOpen, AlertCircle, CheckCircle2, ChevronRight, MapPin, CreditCard, ShieldCheck } from 'lucide-react';

const Catalogue = ({ user }) => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState(['All']);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  
  // Checkout Multi-step State
  const [checkoutStep, setCheckoutStep] = useState(null); // null, 1 (Shipping), 2 (Payment), 3 (Success)
  const [shippingForm, setShippingForm] = useState({
    name: '',
    address: '',
    city: '',
    pincode: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI, Card
  const [cardForm, setCardForm] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });
  
  const [orderError, setOrderError] = useState('');
  const [orderProcessing, setOrderProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  // Fetch books
  const fetchBooks = () => {
    setLoading(true);
    let url = `http://localhost:5000/api/books?sort=${sortBy}`;
    if (selectedGenre !== 'All') {
      url += `&genre=${encodeURIComponent(selectedGenre)}`;
    }
    if (searchQuery) {
      url += `&search=${encodeURIComponent(searchQuery)}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBooks();
  }, [selectedGenre, sortBy]);

  // Initial fetch for genres list
  useEffect(() => {
    fetch('http://localhost:5000/api/books')
      .then((res) => res.json())
      .then((data) => {
        const uniqueGenres = ['All', ...new Set(data.map((b) => b.genre))];
        setGenres(uniqueGenres);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  const handleBookClick = (book) => {
    setSelectedBook(book);
    setCheckoutStep(null);
    setOrderError('');
    setOrderProcessing(false);
    setCompletedOrder(null);
    setShippingForm({
      name: user ? user.username : '',
      address: '',
      city: '',
      pincode: '',
      phone: ''
    });
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
    setCheckoutStep(null);
  };

  const handleStartCheckout = () => {
    if (!user) {
      setOrderError('You must be logged in to purchase books.');
      return;
    }
    setOrderError('');
    setCheckoutStep(1); // Advance to shipping
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    const { name, address, city, pincode, phone } = shippingForm;
    if (!name || !address || !city || !pincode || !phone) {
      setOrderError('Please fill in all shipping details.');
      return;
    }
    if (phone.length < 10) {
      setOrderError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setOrderError('');
    setCheckoutStep(2); // Advance to payment
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (paymentMethod === 'Card') {
      const { number, expiry, cvv } = cardForm;
      if (!number || !expiry || !cvv) {
        setOrderError('Please fill in all card details.');
        return;
      }
    }
    
    setOrderError('');
    setOrderProcessing(true);

    try {
      // Post order to database
      const orderPayload = {
        items: [
          {
            title: selectedBook.title,
            price: selectedBook.price,
            quantity: 1
          }
        ],
        shippingDetails: shippingForm,
        paymentMethod: paymentMethod,
        totalAmount: selectedBook.price
      };

      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Order payment failed.');
      }

      // Simulate payment delay
      setTimeout(() => {
        setCompletedOrder(data);
        setOrderProcessing(false);
        setCheckoutStep(3); // Advance to success invoice
      }, 1500);

    } catch (err) {
      setOrderError(err.message);
      setOrderProcessing(false);
    }
  };

  return (
    <div className="container" style={styles.container}>
      <div style={styles.header}>
        <h1 className="page-title" style={styles.title}>The Catalogue</h1>
        <p style={styles.subtitle}>Browse through our curated vault and purchase your next favorite read.</p>
      </div>

      {/* Filter and search bar controls */}
      <div style={styles.controls} className="glass-card">
        <form onSubmit={handleSearchSubmit} style={styles.searchWrapper}>
          <Search size={18} style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search by title, author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" className="btn btn-primary" style={styles.searchBtn}>Search</button>
        </form>

        <div style={styles.selectors}>
          <div style={styles.sortWrapper}>
            <SlidersHorizontal size={16} style={{ color: 'var(--text-secondary)' }} />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)} 
              style={styles.select}
            >
              <option value="newest">Newest Releases</option>
              <option value="rating">Highest Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Genre tabs */}
      <div style={styles.genreTabs}>
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            style={{
              ...styles.genreTab,
              backgroundColor: selectedGenre === genre ? 'var(--accent-primary)' : 'rgba(255,255,255,0.03)',
              color: selectedGenre === genre ? '#070a13' : 'var(--text-secondary)',
              borderColor: selectedGenre === genre ? 'var(--accent-primary)' : 'var(--glass-border)',
            }}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Grid of Books */}
      {loading ? (
        <div style={styles.loading}>Loading books...</div>
      ) : books.length > 0 ? (
        <div className="grid-cols-responsive" style={{ cursor: 'pointer' }}>
          {books.map((book) => (
            <div 
              key={book._id} 
              style={styles.bookCard} 
              className="glass-card"
              onClick={() => handleBookClick(book)}
            >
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
        <div style={styles.noResults} className="glass-card">
          <BookOpen size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>No Books Found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>We couldn't find any books matching your criteria. Try adjusting your filters or search query.</p>
        </div>
      )}

      {/* Book Detail / Checkout Modal */}
      {selectedBook && (
        <div style={styles.modalOverlay} onClick={handleCloseModal}>
          <div style={styles.modalContent} className="glass-card" onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={handleCloseModal}>
              <X size={20} />
            </button>
            
            {/* Step 0: Book Details View */}
            {checkoutStep === null && (
              <div style={styles.modalBody}>
                <div style={styles.modalImgWrapper}>
                  <img src={selectedBook.imageUrl} alt={selectedBook.title} style={styles.modalImg} />
                </div>
                
                <div style={styles.modalDetails}>
                  <div style={styles.modalHeaderRow}>
                    <span style={styles.modalGenre}>{selectedBook.genre}</span>
                    <div style={styles.modalRating}>
                      <Star size={16} fill="var(--accent-primary)" stroke="none" />
                      <span style={{ fontWeight: '600' }}>{selectedBook.rating} / 5.0</span>
                    </div>
                  </div>
                  
                  <h2 style={styles.modalTitle}>{selectedBook.title}</h2>
                  <p style={styles.modalAuthor}>Written by <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{selectedBook.author}</span></p>
                  
                  <div style={styles.metaRow}>
                    <div style={styles.metaItem}>
                      <Calendar size={16} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
                      <span>Published: {selectedBook.publishedYear || 'N/A'}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <span style={{ fontWeight: '700', color: 'var(--accent-primary)', fontSize: '20px' }}>₹{selectedBook.price}</span>
                    </div>
                  </div>
                  
                  <div style={styles.descriptionBlock}>
                    <h4 style={styles.descTitle}>Synopsis</h4>
                    <p style={styles.descText}>{selectedBook.description}</p>
                  </div>

                  {orderError && (
                    <div style={styles.modalErrorAlert}>
                      <AlertCircle size={16} />
                      <span>{orderError}</span>
                    </div>
                  )}
                  
                  <div style={styles.modalActions}>
                    <button onClick={handleStartCheckout} className="btn btn-primary" style={styles.buyBtn}>
                      Buy Now (Instant Purchase)
                    </button>
                    <button onClick={handleCloseModal} className="btn btn-secondary" style={styles.cancelBtn}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Shipping Form */}
            {checkoutStep === 1 && (
              <div style={styles.checkoutWrapper}>
                <div style={styles.checkoutHeader}>
                  <MapPin size={24} className="text-gold" />
                  <h2 style={styles.checkoutTitle}>Shipping & Delivery Details</h2>
                  <p style={styles.checkoutSubtitle}>Provide your dispatch address for shipping copy.</p>
                </div>

                <form onSubmit={handleShippingSubmit} style={styles.checkoutForm}>
                  {orderError && (
                    <div style={styles.modalErrorAlert}>
                      <AlertCircle size={16} />
                      <span>{orderError}</span>
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Receiver name"
                      value={shippingForm.name}
                      onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Street Address</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="House No, Apartment, Street name"
                      value={shippingForm.address}
                      onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                      required
                    />
                  </div>

                  <div style={styles.formRow}>
                    <div className="form-group" style={{ flexGrow: 1 }}>
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Mumbai"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ width: '140px' }}>
                      <label className="form-label">Pin Code</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="400001"
                        value={shippingForm.pincode}
                        onChange={(e) => setShippingForm({ ...shippingForm, pincode: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="10-digit mobile number"
                      maxLength="10"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div style={styles.modalActions}>
                    <button type="submit" className="btn btn-primary" style={styles.buyBtn}>
                      <span>Proceed to Payment</span>
                      <ChevronRight size={18} />
                    </button>
                    <button type="button" onClick={() => setCheckoutStep(null)} className="btn btn-secondary" style={styles.cancelBtn}>
                      Back
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 2: Payment Gateway Interface */}
            {checkoutStep === 2 && (
              <div style={styles.checkoutWrapper}>
                <div style={styles.checkoutHeader}>
                  <CreditCard size={24} className="text-gold" />
                  <h2 style={styles.checkoutTitle}>Secure Checkout</h2>
                  <p style={styles.checkoutSubtitle}>Select payment preference and authorize total.</p>
                </div>

                <div style={styles.summaryBox}>
                  <span>Total Amount Due:</span>
                  <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--accent-primary)' }}>₹{selectedBook.price}</span>
                </div>

                {orderError && (
                  <div style={styles.modalErrorAlert}>
                    <AlertCircle size={16} />
                    <span>{orderError}</span>
                  </div>
                )}

                <div style={styles.tabHeader}>
                  <button 
                    type="button"
                    style={{
                      ...styles.paymentTabBtn,
                      borderBottomColor: paymentMethod === 'UPI' ? 'var(--accent-primary)' : 'transparent',
                      color: paymentMethod === 'UPI' ? 'var(--text-primary)' : 'var(--text-muted)'
                    }}
                    onClick={() => setPaymentMethod('UPI')}
                  >
                    UPI / Scan QR
                  </button>
                  <button 
                    type="button"
                    style={{
                      ...styles.paymentTabBtn,
                      borderBottomColor: paymentMethod === 'Card' ? 'var(--accent-primary)' : 'transparent',
                      color: paymentMethod === 'Card' ? 'var(--text-primary)' : 'var(--text-muted)'
                    }}
                    onClick={() => setPaymentMethod('Card')}
                  >
                    Credit / Debit Card
                  </button>
                </div>

                <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {paymentMethod === 'UPI' ? (
                    <div style={styles.qrSection}>
                      <div style={styles.qrBox}>
                        {/* Mock QR Code graphic using styled CSS */}
                        <div style={styles.qrInner}>
                          <div style={{ width: '120px', height: '120px', background: 'repeating-concentric-gradient(black, white 10px, black 20px)', borderRadius: '4px' }}></div>
                        </div>
                      </div>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', textAlign: 'center' }}>
                        Scan using BHIM UPI, GPay, PhonePe, or Paytm.<br />
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>UPI ID: antigravitybooks@upi</span>
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div className="form-group">
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="4111 2222 3333 4444"
                          maxLength="16"
                          value={cardForm.number}
                          onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                          required
                        />
                      </div>
                      <div style={styles.formRow}>
                        <div className="form-group" style={{ flexGrow: 1 }}>
                          <label className="form-label">Expiry Date</label>
                          <input
                            type="text"
                            className="form-input"
                            placeholder="MM/YY"
                            maxLength="5"
                            value={cardForm.expiry}
                            onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                            required
                          />
                        </div>
                        <div className="form-group" style={{ width: '120px' }}>
                          <label className="form-label">CVV</label>
                          <input
                            type="password"
                            className="form-input"
                            placeholder="•••"
                            maxLength="3"
                            value={cardForm.cvv}
                            onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div style={styles.shieldRow}>
                    <ShieldCheck size={16} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
                    <span>Secure SSL 256-Bit Encrypted Payments</span>
                  </div>

                  <div style={styles.modalActions}>
                    <button 
                      type="submit" 
                      className="btn btn-primary" 
                      style={styles.buyBtn}
                      disabled={orderProcessing}
                    >
                      {orderProcessing ? 'Authorizing Payment...' : `Pay ₹${selectedBook.price}`}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setCheckoutStep(1)} 
                      className="btn btn-secondary" 
                      style={styles.cancelBtn}
                      disabled={orderProcessing}
                    >
                      Back
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Success Screen (Invoice) */}
            {checkoutStep === 3 && completedOrder && (
              <div style={styles.successWrapper}>
                {/* Floating confetti effect details inside container */}
                <div style={styles.invoiceIcon}>
                  <CheckCircle2 size={46} style={{ color: 'var(--color-success)' }} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Payment Successful!
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                  Thank you! Your transaction has been recorded.
                </p>

                <div style={styles.invoiceBox} className="glass-card">
                  <div style={styles.invoiceRow}>
                    <span style={styles.invoiceLabel}>Order ID:</span>
                    <span style={styles.invoiceVal}>{completedOrder.paymentDetails?.orderId}</span>
                  </div>
                  <div style={styles.invoiceRow}>
                    <span style={styles.invoiceLabel}>Book:</span>
                    <span style={styles.invoiceVal}>{selectedBook.title}</span>
                  </div>
                  <div style={styles.invoiceRow}>
                    <span style={styles.invoiceLabel}>Deliver to:</span>
                    <span style={styles.invoiceVal}>{completedOrder.shippingDetails?.name}</span>
                  </div>
                  <div style={styles.invoiceRow}>
                    <span style={styles.invoiceLabel}>Address:</span>
                    <span style={styles.invoiceVal} className={styles.multilineVal}>
                      {completedOrder.shippingDetails?.address}, {completedOrder.shippingDetails?.city} - {completedOrder.shippingDetails?.pincode}
                    </span>
                  </div>
                  <div style={styles.invoiceDivider}></div>
                  <div style={styles.invoiceRowTotal}>
                    <span>Paid Amount:</span>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: '700', fontSize: '18px' }}>₹{completedOrder.totalAmount}</span>
                  </div>
                </div>

                <div style={styles.successActions}>
                  <button 
                    onClick={() => {
                      handleCloseModal();
                      navigate('/orders');
                    }} 
                    className="btn btn-primary" 
                    style={{ width: '100%' }}
                  >
                    Go to My Orders
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    paddingTop: '60px',
    paddingBottom: '80px',
  },
  header: {
    marginBottom: '40px',
    textAlign: 'center',
  },
  title: {
    marginBottom: '8px',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '16px',
  },
  controls: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    padding: '20px 24px',
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
    maxWidth: '500px',
    width: '100%',
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    color: 'var(--text-muted)',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 48px',
    backgroundColor: 'rgba(7, 10, 19, 0.6)',
    border: '1px solid var(--glass-border)',
    borderRadius: 'var(--border-radius-sm)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    fontSize: '15px',
    outline: 'none',
    transition: 'var(--transition-smooth)',
  },
  searchBtn: {
    position: 'absolute',
    right: '6px',
    padding: '6px 16px',
    fontSize: '13px',
  },
  selectors: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  sortWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(7, 10, 19, 0.6)',
    border: '1px solid var(--glass-border)',
    borderRadius: 'var(--border-radius-sm)',
    padding: '4px 12px',
  },
  select: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    fontSize: '14px',
    fontWeight: '500',
    outline: 'none',
    cursor: 'pointer',
    padding: '8px 0',
  },
  genreTabs: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '40px',
  },
  genreTab: {
    padding: '8px 18px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '600',
    border: '1px solid',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  loading: {
    textAlign: 'center',
    padding: '60px',
    color: 'var(--text-secondary)',
    fontSize: '16px',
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
    paddingTop: '130%',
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
    backgroundColor: 'rgba(7, 10, 19, 0.85)',
    border: '1px solid var(--glass-border)',
    color: 'var(--accent-primary)',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },
  bookInfo: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  bookTitle: {
    fontSize: '17px',
    fontWeight: '600',
    marginBottom: '6px',
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    color: 'var(--text-primary)',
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
    fontSize: '17px',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  noResults: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 24px',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto',
  },
  // Modal Styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(3, 5, 10, 0.88)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modalContent: {
    width: '100%',
    maxWidth: '750px',
    padding: '36px',
    position: 'relative',
    maxHeight: '92vh',
    overflowY: 'auto',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '50%',
    transition: 'var(--transition-fast)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    display: 'grid',
    gridTemplateColumns: '250px 1fr',
    gap: '36px',
  },
  modalImgWrapper: {
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
  },
  modalImg: {
    width: '100%',
    display: 'block',
    objectFit: 'cover',
  },
  modalDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  modalHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalGenre: {
    backgroundColor: 'var(--accent-glow)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    color: 'var(--accent-primary)',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },
  modalRating: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'var(--accent-primary)',
  },
  modalTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '30px',
    fontWeight: '700',
    lineHeight: '1.2',
  },
  modalAuthor: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
  },
  metaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--glass-border)',
    borderBottom: '1px solid var(--glass-border)',
    padding: '12px 0',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  descriptionBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  descTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  descText: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.7',
  },
  modalActions: {
    display: 'flex',
    gap: '16px',
    marginTop: '16px',
  },
  buyBtn: {
    flexGrow: 1,
    padding: '12px 24px',
  },
  cancelBtn: {
    padding: '12px 24px',
  },
  modalErrorAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
    border: '1px solid rgba(244, 63, 94, 0.2)',
    borderRadius: '6px',
    color: 'var(--color-error)',
    fontSize: '14px',
  },
  // Checkout Specific Styles
  checkoutWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  checkoutHeader: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
  },
  checkoutTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '26px',
    fontWeight: '700',
  },
  checkoutSubtitle: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  checkoutForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  formRow: {
    display: 'flex',
    gap: '20px',
  },
  summaryBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 18px',
    backgroundColor: 'rgba(7, 10, 19, 0.5)',
    border: '1px solid var(--glass-border)',
    borderRadius: '8px',
    fontSize: '15px',
  },
  tabHeader: {
    display: 'flex',
    borderBottom: '1px solid var(--glass-border)',
    marginBottom: '8px',
  },
  paymentTabBtn: {
    flexGrow: 1,
    padding: '12px',
    background: 'none',
    border: 'none',
    borderBottom: '2px solid transparent',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'var(--transition-fast)',
  },
  qrSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
    padding: '12px 0',
  },
  qrBox: {
    padding: '16px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
  },
  qrInner: {
    width: '120px',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '13px',
    color: 'var(--text-muted)',
  },
  // Success Screen
  successWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '10px 0',
  },
  invoiceIcon: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  invoiceBox: {
    width: '100%',
    maxWidth: '480px',
    padding: '24px',
    borderRadius: '8px',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '32px',
    backgroundColor: 'rgba(7, 10, 19, 0.5)',
  },
  invoiceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    fontSize: '14px',
  },
  invoiceLabel: {
    color: 'var(--text-muted)',
    width: '100px',
    flexShrink: 0,
  },
  invoiceVal: {
    color: 'var(--text-primary)',
    fontWeight: '500',
    textAlign: 'right',
  },
  multilineVal: {
    textAlign: 'right',
    maxWidth: '280px',
    lineHeight: '1.4',
  },
  invoiceDivider: {
    height: '1px',
    backgroundColor: 'var(--glass-border)',
    margin: '6px 0',
  },
  invoiceRowTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '15px',
    fontWeight: '600',
  },
  successActions: {
    width: '100%',
    maxWidth: '480px',
  }
};

export default Catalogue;
