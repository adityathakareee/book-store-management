import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Calendar, CreditCard, MapPin, Phone, User, BookOpen, ChevronRight, Hash } from 'lucide-react';

const Orders = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetch('http://localhost:5000/api/orders/my-orders', {
      headers: {
        'Authorization': `Bearer ${user.token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [user, navigate]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  return (
    <div className="container" style={styles.container}>
      <div style={styles.header}>
        <h1 className="page-title" style={styles.title}>Your Orders</h1>
        <p style={styles.subtitle}>Track your purchase history and order status details.</p>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading purchase history...</div>
      ) : orders.length > 0 ? (
        <div style={styles.ordersList}>
          {orders.map((order) => (
            <div key={order._id} style={styles.orderCard} className="glass-card">
              <div style={styles.orderHeader}>
                <div style={styles.headerLeft}>
                  <div style={styles.orderIdBlock}>
                    <Hash size={15} className="text-gold" style={{ display: 'inline', WebkitTextFillColor: 'initial' }} />
                    <span style={styles.orderId}>{order.paymentDetails?.orderId || order._id}</span>
                  </div>
                  <div style={styles.dateBlock}>
                    <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                    <span>{formatDate(order.createdAt)}</span>
                  </div>
                </div>
                <div style={styles.headerRight}>
                  <span style={styles.statusBadge}>SUCCESSFUL</span>
                </div>
              </div>

              <div style={styles.orderBody}>
                {/* Items column */}
                <div style={styles.itemsSection}>
                  <h4 style={styles.sectionLabel}>Purchased Books</h4>
                  <div style={styles.itemsList}>
                    {order.items.map((item, idx) => (
                      <div key={idx} style={styles.itemRow}>
                        <div style={styles.itemBullet}>
                          <BookOpen size={14} style={{ color: 'var(--accent-primary)' }} />
                        </div>
                        <div style={styles.itemDetails}>
                          <span style={styles.itemTitle}>{item.title}</span>
                          <span style={styles.itemMeta}>Qty: {item.quantity || 1} &bull; Price: ₹{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping & Payment columns */}
                <div style={styles.metaSection}>
                  <div style={styles.metaBlock}>
                    <h4 style={styles.sectionLabel}>Delivery Address</h4>
                    <div style={styles.metaItem}>
                      <User size={14} style={{ color: 'var(--text-muted)' }} />
                      <span style={styles.metaText}>{order.shippingDetails?.name}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <MapPin size={14} style={{ color: 'var(--text-muted)' }} />
                      <span style={styles.metaText}>
                        {order.shippingDetails?.address}, {order.shippingDetails?.city} - {order.shippingDetails?.pincode}
                      </span>
                    </div>
                    <div style={styles.metaItem}>
                      <Phone size={14} style={{ color: 'var(--text-muted)' }} />
                      <span style={styles.metaText}>{order.shippingDetails?.phone}</span>
                    </div>
                  </div>

                  <div style={styles.metaBlock}>
                    <h4 style={styles.sectionLabel}>Payment Summary</h4>
                    <div style={styles.metaItem}>
                      <CreditCard size={14} style={{ color: 'var(--text-muted)' }} />
                      <span style={styles.metaText}>Method: {order.paymentDetails?.method} ({order.paymentDetails?.status})</span>
                    </div>
                    <div style={styles.totalRow}>
                      <span>Total Paid:</span>
                      <span style={styles.totalPrice}>₹{order.totalAmount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.noOrders} className="glass-card">
          <ShoppingBag size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>No Orders Placed Yet</h3>
          <p style={{ color: 'var(--text-secondary)' }}>You haven't made any purchases. Explore our collection to find your favorite books!</p>
          <Link to="/catalogue" className="btn btn-primary" style={{ marginTop: '24px' }}>
            <span>Go to Catalogue</span>
            <ChevronRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    paddingTop: '60px',
    paddingBottom: '80px',
    minHeight: 'calc(100vh - 160px)',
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
  loading: {
    textAlign: 'center',
    padding: '60px',
    color: 'var(--text-secondary)',
    fontSize: '16px',
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  orderCard: {
    padding: '0',
    overflow: 'hidden',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderBottom: '1px solid var(--glass-border)',
    backgroundColor: 'rgba(255,255,255,0.02)',
    flexWrap: 'wrap',
    gap: '12px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  orderIdBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    fontWeight: '700',
  },
  orderId: {
    color: 'var(--text-primary)',
  },
  dateBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  headerRight: {},
  statusBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    color: 'var(--color-success)',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },
  orderBody: {
    padding: '24px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
  },
  // Responsive handling via CSS overrides/flex boxes
  '@media (max-width: 768px)': {
    orderBody: {
      gridTemplateColumns: '1fr',
    }
  },
  itemsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  sectionLabel: {
    fontSize: '13px',
    fontWeight: '700',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '4px',
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  itemRow: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
  },
  itemBullet: {
    marginTop: '3px',
  },
  itemDetails: {
    display: 'flex',
    flexDirection: 'column',
  },
  itemTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  itemMeta: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  metaSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  metaBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  metaText: {
    lineHeight: '1.4',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--glass-border)',
    paddingTop: '12px',
    marginTop: '6px',
    fontSize: '15px',
    fontWeight: '600',
  },
  totalPrice: {
    fontSize: '20px',
    fontWeight: '700',
    color: 'var(--accent-primary)',
  },
  noOrders: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 24px',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto',
  }
};

export default Orders;
