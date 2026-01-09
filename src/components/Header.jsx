import { useState } from 'react';
import {
  FaUtensils,
  FaChevronDown,
  FaEnvelope,
  FaSignOutAlt
} from 'react-icons/fa';

function Header({ user, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-logo">
          <FaUtensils className="logo-icon" />
          <span className="logo-text">Smart Recipe Recommendations</span>
        </div>

        <div className="header-user">
          <div
            className="user-profile"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="user-name">Hello, {user.name}!</span>
            <FaChevronDown className="dropdown-arrow" />
          </div>

          {showDropdown && (
            <div className="user-dropdown">
              <div className="dropdown-item user-info">
                <FaEnvelope style={{ marginRight: '0.5rem' }} />
                <span className="user-email">{user.email}</span>
              </div>
              <div className="dropdown-divider"></div>
              <button
                className="dropdown-item logout-btn"
                onClick={onLogout}
              >
                <FaSignOutAlt style={{ marginRight: '0.5rem' }} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;