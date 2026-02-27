import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleCategoryClick = (categoryId) => {

    const categoryUrl = `${window.location.origin}/#/category/${categoryId}`;
    window.open(categoryUrl, '_blank', 'noopener,noreferrer');
  };

  const handleViewAllClick = () => {

    const productsUrl = `${window.location.origin}/#/`;
    window.open(productsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          
          <div className="footer-section">
            <h3 className="footer-title">Sri L&P Food Exports</h3>
            <p className="footer-description">
              Connecting farmers to global markets with premium quality agricultural products. 
              We are committed to excellence and sustainability.
            </p>
            <div className="footer-social">
              <a href="https://wa.me/919966857848" target="_blank" rel="noopener noreferrer" className="social-link whatsapp" title="WhatsApp">
                📱
              </a>
              <a href="mailto:lpexports2022@gmail.com" className="social-link email" title="Email">
                ✉️
              </a>
              <a href="tel:+919966857848" className="social-link phone" title="Phone">
                📞
              </a>
            </div>
          </div>

          
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          
          <div className="footer-section">
            <h4 className="footer-heading">Our Products</h4>
            <ul className="footer-links">
              <li><button onClick={() => handleCategoryClick('fruits')} className="footer-link-btn">Fruits</button></li>
              <li><button onClick={() => handleCategoryClick('pulses')} className="footer-link-btn">Pulses</button></li>
              <li><button onClick={() => handleCategoryClick('seeds-nuts')} className="footer-link-btn">Seeds & Nuts</button></li>
              <li><button onClick={() => handleCategoryClick('spices')} className="footer-link-btn">Spices</button></li>
              <li><button onClick={() => handleCategoryClick('others')} className="footer-link-btn">Others</button></li>
            </ul>
          </div>

          
          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <div className="contact-info-footer">
              <p className="contact-item">
                <span className="contact-label">Email:</span>
                <a href="mailto:lpexports2022@gmail.com">lpexports2022@gmail.com</a>
              </p>
              <p className="contact-item">
                <span className="contact-label">Phone:</span>
                <a href="tel:+919966857848">+91 9966857848</a>
              </p>
            </div>
          </div>
        </div>

        
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; {currentYear} Sri L&P Food Exports & Imports. All rights reserved.
            </p>
          </div>
          <p className="footer-tagline">Connecting Farms to Global Markets</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
