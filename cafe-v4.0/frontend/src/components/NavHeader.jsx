import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_VERSION, THEME } from '../menu';

export default function NavHeader({ title, subtitle }) {
  const location = useLocation();

  return (
    <header>
      <h1>{title}</h1>
      <p className="tagline">{subtitle}</p>
      <div className="version-badge" title="Application Version">
        v{APP_VERSION} • {THEME}
      </div>
      <nav>
        <Link className={location.pathname === '/' ? 'active' : ''} to="/">
          Order
        </Link>
        <Link className={location.pathname === '/kitchen' ? 'active' : ''} to="/kitchen">
          Kitchen
        </Link>
        <Link className={location.pathname === '/display' ? 'active' : ''} to="/display">
          Display
        </Link>
      </nav>
    </header>
  );
}
