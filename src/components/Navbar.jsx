import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={handleLinkClick}>
          <img src="https://www.safetyplus.co.uk/cdn/shop/files/logo_165x@2x.png?v=1744825641" alt="SafetyPlus" />
        </Link>

        <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          {isHomePage ? (
            <>
              <a href="#products" onClick={handleLinkClick}>Products</a>
              <a href="#free-course" onClick={handleLinkClick}>Free Course</a>
              <a href="#b2b" onClick={handleLinkClick}>Course Details</a>
              <a href="#about" onClick={handleLinkClick}>Certification</a>
              <a href="#about" onClick={handleLinkClick}>About</a>
              <a href="#contact" onClick={handleLinkClick}>Contact</a>
            </>
          ) : (
            <>
              <Link to="/" onClick={handleLinkClick}>Home</Link>
              <Link to="/#products" onClick={handleLinkClick}>Products</Link>
              <Link to="/#b2b" onClick={handleLinkClick}>B2B</Link>
              <Link to="/#about" onClick={handleLinkClick}>About</Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          <a href="#free-course" className="btn btn-primary shop-btn">
            Get Free Certification
          </a>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
