import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function DashboardNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isSellerPage = location.pathname.startsWith('/seller');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Clicking logo returns to HomePage without logging out */}
        <Link to="/" className="navbar-logo">
          Wordook
        </Link>

        <div className="navbar-actions">
          <Link to="/" className="signin-link">
            Browse Store
          </Link>

          {/* Switch between Buyer and Seller views if dual-role */}
          {user?.isSeller && (
            <Link
              to={isSellerPage ? '/buyer/dashboard' : '/seller/dashboard'}
              className="signin-link"
              style={{ backgroundColor: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}
            >
              {isSellerPage ? 'Switch to Buyer' : 'Switch to Seller'}
            </Link>
          )}

          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            {user?.name || 'Account'}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="signin-link"
            style={{ background: 'transparent', cursor: 'pointer' }}
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}