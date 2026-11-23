import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardNavbar from '../../components/navigation/DashboardNavbar';
import Footer from '../../components/navigation/Footer';
import { useAuth } from '../../context/AuthContext';
import '../../Styles/BuyerDashboard.css';

const MOCK_ORDERS = [
  { id: 'WDK-1042', bookTitle: 'Clean Code (Used)', seller: 'Ali Book Corner', total: 1450, status: 'Delivered', date: '2026-11-18' },
  { id: 'WDK-1049', bookTitle: 'The Pragmatic Programmer', seller: 'TechReads PK', total: 2200, status: 'Shipped', date: '2026-11-21' },
  { id: 'WDK-1053', bookTitle: 'Atomic Habits', seller: 'Multan Book Depot', total: 1300, status: 'Pending', date: '2026-11-22' },
];

const MOCK_WISHLIST = [
  { id: 5, title: 'Design Patterns', author: 'Erich Gamma', condition: 'Used', price: 1600 },
  { id: 6, title: '1984', author: 'George Orwell', condition: 'Used', price: 650 },
];

export default function BuyerDashboard() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [orders] = useState(MOCK_ORDERS);
  const [wishlist, setWishlist] = useState(MOCK_WISHLIST);
  const [profile, setProfile] = useState({
    fullName: user?.name || 'Muhammad Mudasir',
    email: user?.email || 'mudasir@wordook.com',
    phone: '0300-1234567',
    city: 'Multan',
    address: 'House 14, Block B, Bosan Road, Multan',
  });
  const [savedMessage, setSavedMessage] = useState('');

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (user) {
      login({ ...user, name: profile.fullName });
    }
    setSavedMessage('Delivery profile updated.');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleActivateSeller = () => {
    if (user) {
      login({ ...user, isSeller: true });
    }
    navigate('/seller/dashboard');
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="buyer-dashboard">
      <DashboardNavbar />

      <div className="dashboard-container">
        <aside className="buyer-sidebar">
          <div className="buyer-profile-brief">
            <h3>{profile.fullName}</h3>
            <p>{profile.email}</p>
          </div>

          <nav className="sidebar-nav">
            <button
              type="button"
              className={`sidebar-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className={`sidebar-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              My Orders ({orders.length})
            </button>
            <button
              type="button"
              className={`sidebar-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
              onClick={() => setActiveTab('wishlist')}
            >
              Saved Books ({wishlist.length})
            </button>
            <button
              type="button"
              className={`sidebar-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile & Address
            </button>
          </nav>
        </aside>

        <main className="dashboard-main">
          {activeTab === 'overview' && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <span>Active Orders</span>
                  <h4>{orders.filter((o) => o.status !== 'Delivered').length}</h4>
                </div>
                <div className="stat-card">
                  <span>Completed Purchases</span>
                  <h4>{orders.filter((o) => o.status === 'Delivered').length}</h4>
                </div>
                <div className="stat-card">
                  <span>Saved Books</span>
                  <h4>{wishlist.length}</h4>
                </div>
              </div>

              <div className="panel-card">
                <h2>Recent Orders</h2>
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Book</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td><strong>{order.id}</strong></td>
                        <td>{order.bookTitle}</td>
                        <td>Rs. {order.total.toLocaleString()}</td>
                        <td>
                          <span className={`status-pill ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <div className="panel-card">
              <h2>Order History & Tracking</h2>
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Book</th>
                    <th>Seller</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>
                      <td>{order.bookTitle}</td>
                      <td>{order.seller}</td>
                      <td>{order.date}</td>
                      <td>Rs. {order.total.toLocaleString()}</td>
                      <td>
                        <span className={`status-pill ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="panel-card">
              <h2>Saved Books</h2>
              {wishlist.length === 0 ? (
                <p>No saved books yet. Browse the <Link to="/">catalog</Link> to add some.</p>
              ) : (
                <div className="wishlist-list">
                  {wishlist.map((book) => (
                    <div key={book.id} className="wishlist-item">
                      <strong>{book.title}</strong>
                      <span style={{ fontSize: '0.85rem', color: '#5f6c7b' }}>{book.author} ({book.condition})</span>
                      <span style={{ fontWeight: 700, color: '#2b6777' }}>Rs. {book.price}</span>
                      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                        <button type="button" className="btn-primary-action" style={{ flex: 1 }}>
                          Move to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromWishlist(book.id)}
                          style={{ padding: '8px 10px', border: '1px solid #c8d8e4', borderRadius: '6px', background: '#fff', cursor: 'pointer' }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="panel-card">
              <h2>Profile & Delivery Address</h2>
              <form className="profile-form" onSubmit={handleProfileSave}>
                <div>
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  />
                </div>
                <div>
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label>City</label>
                  <input
                    type="text"
                    value={profile.city}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  />
                </div>
                <div>
                  <label>Email (Read-only)</label>
                  <input type="email" value={profile.email} disabled />
                </div>
                <div className="full-width">
                  <label>Street Address (for Book Delivery)</label>
                  <textarea
                    rows="2"
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  />
                </div>
                <div className="full-width" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button type="submit" className="btn-primary-action">Save Changes</button>
                  {savedMessage && <span style={{ color: '#166534', fontWeight: 600 }}>{savedMessage}</span>}
                </div>
              </form>

              <div className="seller-upgrade-box">
                <div>
                  <strong style={{ color: '#2b6777' }}>Have used books to sell?</strong>
                  <p style={{ fontSize: '0.85rem', color: '#5f6c7b' }}>
                    Activate seller privileges on your existing Wordook account without creating a second login.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleActivateSeller}
                  className="btn-primary-action"
                  style={{ whiteSpace: 'nowrap' }}
                >
                  {user?.isSeller ? 'Go to Seller Dashboard' : 'Activate Seller Mode'}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}