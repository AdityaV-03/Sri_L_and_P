import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMenuOpen(false);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => scrollToSection('home')} role="button" tabIndex={0} aria-label="Go to home">
          <div className="logo-text">
            <h1>Sri L&P</h1>
            <p className="tagline">Food Exports & Imports</p>
          </div>
        </div>
        
        {isMobile && (
          <button 
            className={`menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="navbar-menu"
          >
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </button>
        )}

        {!isMobile ? (
          <ul className="navbar-menu desktop" role="menubar">
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('home')}>Home</a></li>
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('about')}>About Us</a></li>
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('products')}>Products</a></li>
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('contact')} className="cta-link">Contact Us</a></li>
          </ul>
        ) : (
          <ul 
            id="navbar-menu"
            className={`navbar-menu mobile ${menuOpen ? 'active' : ''}`} 
            role="menubar"
            aria-hidden={!menuOpen}
          >
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('home')}>Home</a></li>
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('about')}>About Us</a></li>
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('products')}>Products</a></li>
            <li role="none"><a role="menuitem" onClick={() => scrollToSection('contact')} className="cta-link">Contact Us</a></li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
