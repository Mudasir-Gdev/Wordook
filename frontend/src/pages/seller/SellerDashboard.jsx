import { useState } from 'react';
import DashboardNavbar from '../../components/navigation/DashboardNavbar';
import Footer from '../../components/navigation/Footer';
import { useAuth } from '../../context/AuthContext';
import '../../Styles/SellerDashboard.css';

const INITIAL_LISTINGS = [
  { id: 101, title: 'Clean Code', author: 'Robert C. Martin', category: 'Programming', condition: 'Used', price: 1450, stock: 3 },
  { id: 102, title: 'Data Structures & Algorithms', author: 'Thomas H. Cormen', category: 'Academic', condition: 'Used', price: 1850, stock: 2 },
  { id: 103, title: 'Atomic Habits', author: 'James Clear', category: 'Academic', condition: 'New', price: 1300, stock: 6 },
];

const INITIAL_SELLER_ORDERS = [
  { orderId: 'WDK-1049', buyer: 'Zainab Tariq', bookTitle: 'Clean Code', qty: 1, total: 1450, status: 'Pending' },
  { orderId: 'WDK-1044', buyer: 'Bilal Ahmed', bookTitle: 'Atomic Habits', qty: 2, total: 2600, status: 'Shipped' },
  { orderId: 'WDK-1038', buyer: 'Ayesha Khan', bookTitle: 'Data Structures & Algorithms', qty: 1, total: 1850, status: 'Delivered' },
];

export default function SellerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [orders, setOrders] = useState(INITIAL_SELLER_ORDERS);
  const [feedback, setFeedback] = useState('');

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    category: 'Programming',
    condition: 'Used',
    price: '',
    stock: 1,
    description: '',
  });

  const totalRevenue = orders
    .filter((o) => o.status !== 'Pending')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;

  const handleAddBook = (e) => {
    e.preventDefault();
    if (!newBook.title.trim() || !newBook.author.trim() || !newBook.price) return;

    const created = {
      id: Date.now(),
      title: newBook.title.trim(),
      author: newBook.author.trim(),
      category: newBook.category,
      condition: newBook.condition,
      price: Number(newBook.price),
      stock: Number(newBook.stock) || 1,
    };

    setListings((prev) => [created, ...prev]);
    setNewBook({
      title: '',
      author: '',
      category: 'Programming',
      condition: 'Used',
      price: '',
      stock: 1,
      description: '',
    });
    setFeedback(`"${created.title}" added to your listings.`);
    setActiveTab('listings');
    setTimeout(() => setFeedback(''), 3500);
  };

  const handleDeleteListing = (id) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.orderId === orderId ? { ...order, status: nextStatus } : order))
    );
  };

  return (
    <div className="seller-dashboard">
      <DashboardNavbar />

      <div className="seller-container">
        <aside className="seller-sidebar">
          <div className="seller-store-brief">
            <h3>{user?.name ? `${user.name}'s Store` : 'Mudasir Book Hub'}</h3>
            <p>Multan • Seller Account</p>
            <span className="seller-badge">Active Seller</span>
          </div>

          <nav className="seller-nav">
            <button
              type="button"
              className={`seller-nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className={`seller-nav-btn ${activeTab === 'listings' ? 'active' : ''}`}
              onClick={() => setActiveTab('listings')}
            >
              My Listings ({listings.length})
            </button>
            <button
              type="button"
              className={`seller-nav-btn ${activeTab === 'add-book' ? 'active' : ''}`}
              onClick={() => setActiveTab('add-book')}
            >
              + Add New Book
            </button>
            <button
              type="button"
              className={`seller-nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Orders ({orders.length})
            </button>
          </nav>
        </aside>

        <main className="seller-main">
          {feedback && (
            <div style={{ background: '#dcfce7', color: '#166534', padding: '10px 14px', borderRadius: '8px', fontWeight: 600 }}>
              {feedback}
            </div>
          )}

          {activeTab === 'overview' && (
            <>
              <div className="seller-stats-grid">
                <div className="seller-stat-card">
                  <span>Total Sales Revenue</span>
                  <h4>Rs. {totalRevenue.toLocaleString()}</h4>
                </div>
                <div className="seller-stat-card">
                  <span>Active Book Listings</span>
                  <h4>{listings.length}</h4>
                </div>
                <div className="seller-stat-card">
                  <span>Pending Dispatch</span>
                  <h4>{pendingOrdersCount}</h4>
                </div>
              </div>

              <div className="seller-panel">
                <div className="seller-panel-header">
                  <h2>Recent Buyer Orders</h2>
                  <button type="button" className="btn-teal" onClick={() => setActiveTab('add-book')}>
                    + List a Book
                  </button>
                </div>

                <table className="seller-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Buyer</th>
                      <th>Book</th>
                      <th>Qty</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.orderId}>
                        <td><strong>{order.orderId}</strong></td>
                        <td>{order.buyer}</td>
                        <td>{order.bookTitle}</td>
                        <td>{order.qty}</td>
                        <td>Rs. {order.total.toLocaleString()}</td>
                        <td>
                          <select
                            className="order-status-select"
                            value={order.status}
                            onChange={(e) => handleOrderStatusChange(order.orderId, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'listings' && (
            <div className="seller-panel">
              <div className="seller-panel-header">
                <h2>My Book Listings</h2>
                <button type="button" className="btn-teal" onClick={() => setActiveTab('add-book')}>
                  + Add New Book
                </button>
              </div>

              <table className="seller-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Condition</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {listings.map((book) => (
                    <tr key={book.id}>
                      <td><strong>{book.title}</strong></td>
                      <td>{book.author}</td>
                      <td>{book.category}</td>
                      <td>
                        <span className={`cond-pill ${book.condition.toLowerCase()}`}>
                          {book.condition}
                        </span>
                      </td>
                      <td>Rs. {book.price.toLocaleString()}</td>
                      <td>{book.stock}</td>
                      <td>
                        <button
                          type="button"
                          className="btn-danger-outline"
                          onClick={() => handleDeleteListing(book.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'add-book' && (
            <div className="seller-panel">
              <div className="seller-panel-header">
                <h2>Add New / Used Book Listing</h2>
              </div>

              <form className="add-book-form" onSubmit={handleAddBook}>
                <div>
                  <label htmlFor="bookTitle">Book Title</label>
                  <input
                    id="bookTitle"
                    type="text"
                    placeholder="e.g., Operating System Concepts"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="bookAuthor">Author</label>
                  <input
                    id="bookAuthor"
                    type="text"
                    placeholder="e.g., Abraham Silberschatz"
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="bookCategory">Category</label>
                  <select
                    id="bookCategory"
                    value={newBook.category}
                    onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                  >
                    <option value="Programming">Programming</option>
                    <option value="Academic">Academic</option>
                    <option value="Fiction">Fiction</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bookCondition">Condition</label>
                  <select
                    id="bookCondition"
                    value={newBook.condition}
                    onChange={(e) => setNewBook({ ...newBook, condition: e.target.value })}
                  >
                    <option value="Used">Used</option>
                    <option value="New">New</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bookPrice">Price (Rs.)</label>
                  <input
                    id="bookPrice"
                    type="number"
                    min="1"
                    placeholder="1200"
                    value={newBook.price}
                    onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="bookStock">Stock Quantity</label>
                  <input
                    id="bookStock"
                    type="number"
                    min="1"
                    value={newBook.stock}
                    onChange={(e) => setNewBook({ ...newBook, stock: e.target.value })}
                    required
                  />
                </div>

                <div className="full-span">
                  <label htmlFor="bookDesc">Condition Notes / Description</label>
                  <textarea
                    id="bookDesc"
                    rows="3"
                    placeholder="Mention page wear, highlights, edition, or delivery notes..."
                    value={newBook.description}
                    onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
                  />
                </div>

                <div className="full-span">
                  <button type="submit" className="btn-teal">
                    Publish Book Listing
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="seller-panel">
              <div className="seller-panel-header">
                <h2>Manage Incoming Orders</h2>
              </div>

              <table className="seller-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Buyer</th>
                    <th>Book</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.orderId}>
                      <td><strong>{order.orderId}</strong></td>
                      <td>{order.buyer}</td>
                      <td>{order.bookTitle}</td>
                      <td>{order.qty}</td>
                      <td>Rs. {order.total.toLocaleString()}</td>
                      <td>
                        <select
                          className="order-status-select"
                          value={order.status}
                          onChange={(e) => handleOrderStatusChange(order.orderId, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}