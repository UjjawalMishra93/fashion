import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo monospace">FASHION_HOUSE</Link>
      <ul className="nav-links monospace">
        <li><Link to="/">COLLECTION</Link></li>
        <li><Link to="/studio">STUDIO</Link></li>
        <li><Link to="/contact">CONTACT</Link></li>
      </ul>
      <div className="nav-cta monospace">SHOP_NOW</div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 30px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 100;
          mix-blend-mode: difference;
          color: #fff;
        }
        .nav-logo {
          font-weight: 700;
          font-size: 18px;
        }
        .nav-links {
          display: flex;
          gap: 40px;
        }
        .nav-links a {
          font-size: 12px;
          letter-spacing: 1px;
          transition: opacity 0.3s;
        }
        .nav-links a:hover {
          opacity: 0.5;
        }
        .nav-cta {
          border: 1px solid #fff;
          padding: 8px 16px;
          font-size: 12px;
          cursor: pointer;
          transition: background 0.3s, color 0.3s;
        }
        .nav-cta:hover {
          background: #fff;
          color: #000;
        }
        .monospace {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
