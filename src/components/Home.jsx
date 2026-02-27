import { useState, useEffect, useRef } from 'react';
import { generateBrochure } from '../utils/brochureGenerator';
import './Home.css';
import bgImage from "../assets/sri_l_and_p_logo.jpg";

const Home = () => {
  const [bgScale, setBgScale] = useState(1);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      
      const scrolled = window.scrollY;
      const heroHeight = heroRef.current.offsetHeight;
      
      // Limit scaling effect to hero section only (first 80% of hero height)
      const maxScroll = heroHeight * 0.8;
      const limitedScroll = Math.min(scrolled, maxScroll);
      
      // More subtle scaling effect (max 1.1x instead of unlimited)
      const scale = 1 + (limitedScroll * 0.0003);
      setBgScale(Math.min(scale, 1.1)); // Cap at 1.1x
    };

    // Preload background image
    const img = new Image();
    img.src = bgImage;
    img.onload = () => setIsImageLoaded(true);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadBrochure = () => {
    generateBrochure();
  };

  return (
    <>
      <section 
        ref={heroRef}
        className="hero-section" 
        data-aos="fade-down" 
        data-aos-once="false"
      >
        {/* Loading placeholder while image loads */}
        {!isImageLoaded && (
          <div className="hero-bg-loading">
            <div className="loading-spinner"></div>
          </div>
        )}
        
        <div
          className="hero-bg"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.45)), url(${bgImage})`,
            transform: `scale(${bgScale})`,
            opacity: isImageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        />
        
        <div className="hero-content">
          <div className="hero-left" data-aos="fade-up" data-aos-once="false">
            <h1 className="hero-title">Welcome to Sri L &amp; P Food Exports and Imports</h1>
            <p className="hero-sub">Connecting Farms to Global Market</p>
            <div className="hero-buttons">
              <a 
                href="#contact" 
                className="nav-cta hero-cta"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;