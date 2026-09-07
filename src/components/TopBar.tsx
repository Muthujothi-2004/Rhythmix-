import React, { useState, useRef, useEffect } from 'react';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  username: string;
  onLogout: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ searchQuery, onSearchChange, username, onLogout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get initials for avatar
  const initials = username
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="top-bar">
      <div className="search-container">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
        <input
          type="text"
          id="search-input"
          placeholder="Search songs, movies, or artists..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* User Profile with Dropdown */}
      <div className="user-profile-wrap" ref={dropdownRef}>
        <button
          className={`user-profile user-profile--btn ${dropdownOpen ? 'active' : ''}`}
          onClick={() => setDropdownOpen(prev => !prev)}
          id="user-profile-btn"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
        >
          <div className="avatar-gradient avatar-initials">
            <span>{initials}</span>
          </div>
          <span className="user-name">{username}</span>
          <svg
            className={`profile-chevron ${dropdownOpen ? 'open' : ''}`}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div className="profile-dropdown" id="profile-dropdown">
            <div className="profile-dropdown__header">
              <div className="profile-dropdown__avatar">
                <span>{initials}</span>
              </div>
              <div>
                <p className="profile-dropdown__name">{username}</p>
                <p className="profile-dropdown__tag">Rythmix Listener</p>
              </div>
            </div>

            <div className="profile-dropdown__divider"></div>

            <button
              className="profile-dropdown__item profile-dropdown__item--danger"
              onClick={() => { setDropdownOpen(false); onLogout(); }}
              id="logout-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
