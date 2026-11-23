import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ cartCount, onSearch, user, onOpenAuth, onLogout }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ category, query });
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Wordook
        </Link>

        <form className="navbar-search" onSubmit={handleSubmit}>
          <select
            className="search-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Book Category"
          >
            <option value="All">All</option>
            <option value="Fiction">Fiction</option>
            <option value="Programming">Programming</option>
            <option value="Academic">Academic</option>
            <option value="Used">Used Books</option>
          </select>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, author, or ISBN..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-btn" aria-label="Shopping Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="cart-badge">{cartCount}</span>
          </Link>

          {user ? (
            <>
              <Link
                to={user.role === 'seller' ? '/seller/dashboard' : '/buyer/dashboard'}
                className="signin-link"
              >
                Hi, {user.name}
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="signin-link"
                style={{ background: 'transparent', cursor: 'pointer' }}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="signin-link"
              style={{ background: 'transparent', cursor: 'pointer' }}
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}