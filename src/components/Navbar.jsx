import React from 'react';

export default function Navbar({ cartCount, onCartOpen, onSearchOpen, onWishlistToggle, isWishlistActive, onTabChange, activeTab }) {
  const links = [
    { id: 'sofas', label: 'Sofas' },
    { id: 'beds', label: 'Beds' },
    { id: 'tables', label: 'Tables' },
    { id: 'chairs', label: 'Chairs' },
    { id: 'storage', label: 'Storage' },
    { id: 'decor', label: 'Decor' },
  ];

  return (
    <nav className="nav scrolled" id="nav">
      <a href="#home" className="nav__logo" onClick={() => onTabChange('shop')}>ALDER</a>
      
      <ul className="nav__links">
        {links.map((link) => (
          <li key={link.id}>
            <a 
              href={`#${link.id}`} 
              className={`nav__link ${activeTab === 'shop' ? '' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onTabChange('shop');
                setTimeout(() => {
                  const target = document.getElementById(link.id);
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a 
            href="#designer" 
            className={`nav__link nav__link--hl ${activeTab === 'designer' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onTabChange('designer');
            }}
          >
            Design Room
          </a>
        </li>
        <li>
          <a 
            href="#stores" 
            className={`nav__link ${activeTab === 'stores' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onTabChange('stores');
            }}
          >
            Find Stores
          </a>
        </li>
      </ul>

      <div className="nav__actions">
        <button className="nav__icon" id="srchBtn" onClick={onSearchOpen} aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <button 
          className="nav__icon" 
          onClick={onWishlistToggle} 
          style={{ color: isWishlistActive ? 'var(--gold)' : '' }} 
          aria-label="Wishlist"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <button className="nav__cart" onClick={onCartOpen}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <span className="nav__cart-count">{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}
