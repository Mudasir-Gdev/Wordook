import { useState } from 'react';
import Navbar from '../../components/navigation/Navbar';
import BookCard from '../../components/navigation/BookCard';
import Footer from '../../components/navigation/Footer';
import AuthModal from '../../components/auth/AuthModal';
import { useAuth } from '../../context/AuthContext';
import '../../Styles/Homepage.css';

const SAMPLE_BOOKS = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', condition: 'Used', price: 1450, category: 'Programming', isNewArrival: false },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', condition: 'New', price: 2200, category: 'Programming', isNewArrival: true },
  { id: 3, title: 'Dune', author: 'Frank Herbert', condition: 'Used', price: 950, category: 'Fiction', isNewArrival: false },
  { id: 4, title: 'Atomic Habits', author: 'James Clear', condition: 'New', price: 1300, category: 'Academic', isNewArrival: true },
  { id: 5, title: 'Design Patterns', author: 'Erich Gamma', condition: 'Used', price: 1600, category: 'Programming', isNewArrival: true },
  { id: 6, title: '1984', author: 'George Orwell', condition: 'Used', price: 650, category: 'Fiction', isNewArrival: true },
];

const TABS = ['Top Selling', 'New Arrivals', 'Used Books', 'All Books'];

export default function HomePage() {
  const { user, login, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('Top Selling');
  const [cart, setCart] = useState([]);
  const [searchFilter, setSearchFilter] = useState({ category: 'All', query: '' });
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });

  const handleAddToCart = (book, qty) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.id === book.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...book, qty }];
    });
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const filteredBooks = SAMPLE_BOOKS.filter((book) => {
    const matchesQuery =
      book.title.toLowerCase().includes(searchFilter.query.toLowerCase()) ||
      book.author.toLowerCase().includes(searchFilter.query.toLowerCase());

    const matchesCategory =
      searchFilter.category === 'All' ||
      (searchFilter.category === 'Used'
        ? book.condition === 'Used'
        : book.category === searchFilter.category);

    const matchesTab =
      activeTab === 'All Books' ||
      activeTab === 'Top Selling' ||
      (activeTab === 'New Arrivals' && book.isNewArrival) ||
      (activeTab === 'Used Books' && book.condition === 'Used');

    return matchesQuery && matchesCategory && matchesTab;
  });

  const newArrivals = SAMPLE_BOOKS.filter((b) => b.isNewArrival);

  return (
    <div className="page-wrapper">
      <Navbar
        cartCount={totalCartItems}
        onSearch={setSearchFilter}
        user={user}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onLogout={logout}
      />

      <nav className="filter-tabs-bar">
        <div className="container tabs-list">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        <section className="catalog-section">
          <div className="container">
            <div className="section-header">
              <h2>Book Catalog — {activeTab}</h2>
              <span>{filteredBooks.length} books found</span>
            </div>

            <div className="books-grid">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>
        </section>

        <section className="new-arrivals-section">
          <div className="container">
            <div className="section-header">
              <h2>New Arrivals</h2>
            </div>

            <div className="books-grid">
              {newArrivals.map((book) => (
                <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthSuccess={(loggedInUser) => login(loggedInUser)}
      />
    </div>
  );
}