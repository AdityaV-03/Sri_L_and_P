import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './ScrollTruck.css';

const ScrollTruck = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shipPosition, setShipPosition] = useState(0);
  const [shipScale, setShipScale] = useState(1);

  // Helper function to calculate ship position and scale based on progress and window size
  const calculateShipPosition = (progress) => {
    // Base ship dimensions
    let shipBaseWidth = 280; // Original SVG width
    
    // Calculate scale based on window width
    let scale = 1;
    if (window.innerWidth <= 480) {
      scale = 0.6; // Mobile
    } else if (window.innerWidth <= 768) {
      scale = 0.8; // Tablet
    } else if (window.innerWidth <= 1024) {
      scale = 1.0; // Small desktop
    } else {
      scale = 1.2; // Large desktop
    }
    
    setShipScale(scale);
    
    // Calculate scaled ship width
    const shipScaledWidth = shipBaseWidth * scale;
    
    // Calculate max left position to keep ship visible
    const maxLeftPosition = window.innerWidth - shipScaledWidth;
    
    // Calculate the position proportionally
    return (progress / 100) * maxLeftPosition;
  };

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      
      // Calculate scroll progress (0 to 100)
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      const clampedProgress = Math.min(progress, 100);
      
      setScrollProgress(clampedProgress);
      setShipPosition(calculateShipPosition(clampedProgress));
    };

    const handleResize = () => {
      // Recalculate position on window resize
      setShipPosition(calculateShipPosition(scrollProgress));
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollProgress]);

  return (
    <div className="scroll-truck-container">
      {/* Ship Section - on top */}
      <div className="ship-section">
        {/* Ship */}
        <motion.div
          className="ship-wrapper"
          style={{
            left: `${shipPosition}px`,
            transform: `translateX(-50%) scale(${shipScale})`,
          }}
          animate={{
            y: scrollProgress > 0 ? [0, -3, -2, 1, 2, 0, -1, 2, 0] : 0,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg
            className="ship-svg"
            viewBox="0 0 280 110"
            width="280"
            height="110"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="hullGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3d4e5c" />
                <stop offset="30%" stopColor="#2d3748" />
                <stop offset="70%" stopColor="#1a202c" />
                <stop offset="100%" stopColor="#0a0a0a" />
              </linearGradient>
              <linearGradient id="hullSide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1a202c" />
                <stop offset="50%" stopColor="#2d3748" />
                <stop offset="100%" stopColor="#1a202c" />
              </linearGradient>
              <linearGradient id="hullLine" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#DC143C" />
                <stop offset="50%" stopColor="#B00020" />
                <stop offset="100%" stopColor="#8B0000" />
              </linearGradient>
              <linearGradient id="containerGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E88E5" />
                <stop offset="50%" stopColor="#0066CC" />
                <stop offset="100%" stopColor="#004C99" />
              </linearGradient>
              <linearGradient id="containerGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EF5350" />
                <stop offset="50%" stopColor="#DC143C" />
                <stop offset="100%" stopColor="#8B0000" />
              </linearGradient>
              <linearGradient id="containerGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFA726" />
                <stop offset="50%" stopColor="#FF8C00" />
                <stop offset="100%" stopColor="#CC6600" />
              </linearGradient>
              <linearGradient id="containerGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#66BB6A" />
                <stop offset="50%" stopColor="#228B22" />
                <stop offset="100%" stopColor="#006400" />
              </linearGradient>
              <linearGradient id="windowReflection" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E3F2FD" opacity="0.9" />
                <stop offset="40%" stopColor="#87CEEB" opacity="0.7" />
                <stop offset="100%" stopColor="#4A90E2" opacity="0.5" />
              </linearGradient>
              <filter id="containerShadow">
                <feDropShadow dx="2" dy="3" stdDeviation="2" floodOpacity="0.5"/>
              </filter>
              <filter id="shipShadow">
                <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3"/>
              </filter>
            </defs>

            <g filter="url(#shipShadow)">
              <path d="M 20 55 L 30 75 L 250 75 L 265 60 L 265 55 Q 140 50 20 55 Z" fill="url(#hullGradient)" stroke="#1a1a1a" strokeWidth="2" />
              
              <path d="M 265 55 L 270 58 L 265 60 Z" fill="#2d3748" stroke="#1a1a1a" strokeWidth="1" />
              
              
              <path d="M 30 70 Q 140 68 250 70" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
            </g>
            
            
            <path d="M 30 75 L 35 70 L 255 70 L 250 75 Z" fill="rgba(0,0,0,0.4)" />
            <path d="M 35 70 L 38 67 L 252 67 L 255 70 Z" fill="rgba(0,0,0,0.2)" />
            
            
            <path d="M 25 62 Q 140 60 260 62" stroke="url(#hullLine)" strokeWidth="3.5" fill="none" />
            <path d="M 25 64 Q 140 62 260 64" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" />
            
            {/* Keel - deeper and more realistic */}
            <polygon points="30,75 35,84 245,84 250,75" fill="#0a0a0a" stroke="#000" strokeWidth="1.5" />
            {/* Keel highlight */}
            <line x1="35" y1="84" x2="245" y2="84" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            
            {/* Deck structure with railings */}
            <rect x="25" y="52" width="238" height="3" fill="#3a4a5a" stroke="#2a3a4a" strokeWidth="0.5" />
            {/* Deck railing indicators */}
            <line x1="30" y1="52" x2="260" y2="52" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
            
            {/* Multiple cargo containers stacked - Row 1 (bottom) */}
            <g filter="url(#containerShadow)">
              {/* Container 1 - Blue with products */}
              <rect x="35" y="35" width="28" height="17" fill="url(#containerGradient1)" stroke="#003380" strokeWidth="1.2" rx="0.5" />
              <rect x="36" y="36" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              {/* Container ridges */}
              <line x1="39" y1="35" x2="39" y2="52" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="59" y1="35" x2="59" y2="52" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="49" y="44.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">SEEDS</text>
              {/* <text x="42" y="41" fontSize="7">🌾</text>
              <text x="56" y="41" fontSize="7">🌾</text> */}
              
              {/* Container 2 - Red with products */}
              <rect x="65" y="35" width="28" height="17" fill="url(#containerGradient2)" stroke="#660000" strokeWidth="1.2" rx="0.5" />
              <rect x="66" y="36" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              <line x1="69" y1="35" x2="69" y2="52" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="89" y1="35" x2="89" y2="52" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="79" y="44.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">SPICES</text>
              {/* <text x="72" y="41" fontSize="7">🌶️</text>
              <text x="86" y="41" fontSize="7">🌶️</text> */}
              
              {/* Container 3 - Orange with products */}
              <rect x="95" y="35" width="28" height="17" fill="url(#containerGradient3)" stroke="#994400" strokeWidth="1.2" rx="0.5" />
              <rect x="96" y="36" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              <line x1="99" y1="35" x2="99" y2="52" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="119" y1="35" x2="119" y2="52" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="109" y="44.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">NUTS</text>
              {/* <text x="102" y="41" fontSize="7">🥜</text>
              <text x="116" y="41" fontSize="7">🥜</text> */}
              
              {/* Container 4 - Green with products */}
              <rect x="125" y="35" width="28" height="17" fill="url(#containerGradient4)" stroke="#003300" strokeWidth="1.2" rx="0.5" />
              <rect x="126" y="36" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              <line x1="129" y1="35" x2="129" y2="52" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="149" y1="35" x2="149" y2="52" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="139" y="44.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">VEGETABLES</text>
              {/* <text x="132" y="41" fontSize="7">🍵</text>
              <text x="146" y="41" fontSize="7">🍵</text> */}
            </g>
            
            {/* Multiple cargo containers stacked - Row 2 (top) */}
            <g filter="url(#containerShadow)">
              {/* Container 5 - Red */}
              <rect x="42" y="18" width="28" height="17" fill="url(#containerGradient2)" stroke="#660000" strokeWidth="1.2" rx="0.5" />
              <rect x="43" y="19" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              <line x1="46" y1="18" x2="46" y2="35" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="66" y1="18" x2="66" y2="35" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="56" y="27.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">FRUITS</text>
              {/* <text x="49" y="24" fontSize="7">☕</text>
              <text x="63" y="24" fontSize="7">☕</text> */}
              
              {/* Container 6 - Blue */}
              <rect x="72" y="18" width="28" height="17" fill="url(#containerGradient1)" stroke="#003380" strokeWidth="1.2" rx="0.5" />
              <rect x="73" y="19" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              <line x1="76" y1="18" x2="76" y2="35" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="96" y1="18" x2="96" y2="35" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="86" y="27.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">PULSES</text>
              {/* <text x="79" y="24" fontSize="7">🍌</text>
              <text x="93" y="24" fontSize="7">🍌</text> */}
              
              {/* Container 7 - Orange */}
              <rect x="102" y="18" width="28" height="17" fill="url(#containerGradient3)" stroke="#994400" strokeWidth="1.2" rx="0.5" />
              <rect x="103" y="19" width="6" height="5" fill="rgba(255,255,255,0.25)" />
              <line x1="106" y1="18" x2="106" y2="35" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
              <line x1="126" y1="18" x2="126" y2="35" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
              <text x="116" y="27.5" fontSize="3.5" fill="#FFF" fontWeight="700" textAnchor="middle">GRAINS</text>
              {/* <text x="109" y="24" fontSize="7">🌾</text>
              <text x="123" y="24" fontSize="7">🌾</text> */}
            </g>
            
            {/* Bridge/Control tower */}
            <rect x="165" y="25" width="45" height="27" rx="1" fill="#2C2C2C" stroke="#000" strokeWidth="1.2" />
            
            {/* Bridge top cabin */}
            <rect x="170" y="15" width="35" height="12" rx="1" fill="#1a1a2e" stroke="#000" strokeWidth="1" />
            
            {/* Bridge windows - multiple levels with realistic reflections */}
            <rect x="173" y="18" width="6" height="7" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            <rect x="182" y="18" width="6" height="7" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            <rect x="191" y="18" width="6" height="7" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            
            <rect x="168" y="29" width="7" height="9" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            <rect x="178" y="29" width="7" height="9" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            <rect x="188" y="29" width="7" height="9" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            <rect x="198" y="29" width="7" height="9" fill="url(#windowReflection)" stroke="#4A90E2" strokeWidth="0.5" />
            
            {/* Radar/Communication mast */}
            <line x1="187" y1="14" x2="187" y2="5" stroke="#2a2a2a" strokeWidth="2.5" />
            <circle cx="187" cy="5" r="2" fill="#FFD700" opacity="0.9" />
            <line x1="183" y1="8" x2="191" y2="8" stroke="#555" strokeWidth="1" />
            
            {/* Smokestacks - Modern cargo ship style */}
            <g>
              <rect x="215" y="20" width="12" height="25" fill="#DC143C" stroke="#8B0000" strokeWidth="1" rx="1" />
              <rect x="216" y="21" width="10" height="3" fill="rgba(255,255,255,0.2)" />
              <ellipse cx="221" cy="18" rx="6" ry="3" fill="#DC143C" stroke="#8B0000" strokeWidth="0.8" />
            </g>
            
            {/* Company branding on bridge */}
            <text x="187" y="48" fontSize="5" fill="#FFD700" fontWeight="bold" textAnchor="middle">SRI L&amp;P</text>
            
            {/* Flag */}
            <line x1="187" y1="4" x2="205" y2="2" stroke="#333" strokeWidth="1.5" />
            <rect x="202" y="0" width="20" height="12" fill="#FF6B35" stroke="#333" strokeWidth="0.8" rx="0.5" />
            <text x="212" y="7.5" fontSize="4" fill="#FFF" fontWeight="bold" textAnchor="middle">L&amp;P</text>
            
            {/* Propeller and wake effects */}
            {scrollProgress > 0 && scrollProgress < 100 && (
              <g className="bubbles">
                {/* Main propeller wake bubbles */}
                <motion.circle
                  cx="30"
                  cy="78"
                  r="1.5"
                  fill="rgba(255, 255, 255, 0.7)"
                  animate={{
                    y: [0, -20],
                    opacity: [0.7, 0],
                    scale: [1, 0.2]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
                <motion.circle
                  cx="35"
                  cy="80"
                  r="1.2"
                  fill="rgba(255, 255, 255, 0.6)"
                  animate={{
                    y: [0, -18],
                    opacity: [0.6, 0],
                    scale: [1, 0.25]
                  }}
                  transition={{
                    duration: 1.3,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.15
                  }}
                />
                <motion.circle
                  cx="40"
                  cy="79"
                  r="1.0"
                  fill="rgba(255, 255, 255, 0.5)"
                  animate={{
                    y: [0, -16],
                    opacity: [0.5, 0],
                    scale: [1, 0.3]
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.3
                  }}
                />
                <motion.circle
                  cx="45"
                  cy="81"
                  r="0.8"
                  fill="rgba(255, 255, 255, 0.4)"
                  animate={{
                    y: [0, -14],
                    opacity: [0.4, 0],
                    scale: [1, 0.2]
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.45
                  }}
                />
              </g>
            )}
          </svg>
        </motion.div>
      </div>

      {/* River Section - at bottom */}
      <div className="river-section">
        <svg className="river-svg" viewBox="0 0 1200 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="riverGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5fa8d3" />
              <stop offset="40%" stopColor="#4A90E2" />
              <stop offset="100%" stopColor="#2b6cb0" />
            </linearGradient>
            <linearGradient id="deepWater" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(43, 108, 176, 0.3)" />
              <stop offset="100%" stopColor="rgba(26, 65, 105, 0.6)" />
            </linearGradient>
            <filter id="waterShimmer">
              <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="4" result="noise" seed="2">
                <animate attributeName="baseFrequency" dur="20s" values="0.015;0.02;0.015" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <radialGradient id="waterReflection">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </radialGradient>
          </defs>
          
          {/* Water base with shimmer effect */}
          <rect width="1200" height="80" fill="url(#riverGradient)" />
          
          {/* Depth shadows */}
          <motion.ellipse
            cx="600"
            cy="60"
            rx="500"
            ry="15"
            fill="url(#deepWater)"
            animate={{
              rx: [500, 520, 500],
              opacity: [0.4, 0.6, 0.4]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Main wave layer 1 - deep waves */}
          <motion.path
            d="M0,30 Q100,5 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,80 L0,80 Z"
            fill="rgba(74, 144, 226, 0.7)"
            stroke="none"
            filter="url(#waterShimmer)"
            animate={{
              d: [
                "M0,30 Q100,5 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,80 L0,80 Z",
                "M0,30 Q100,48 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,80 L0,80 Z",
                "M0,30 Q100,5 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,80 L0,80 Z",
              ]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Wave layer 2 - mid-depth waves */}
          <motion.path
            d="M0,25 Q120,0 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,80 L0,80 Z"
            fill="rgba(95, 168, 211, 0.6)"
            stroke="none"
            animate={{
              d: [
                "M0,25 Q120,0 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,80 L0,80 Z",
                "M0,25 Q120,42 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,80 L0,80 Z",
                "M0,25 Q120,0 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,80 L0,80 Z",
              ]
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4
            }}
          />
          
          {/* Wave layer 3 - surface ripples */}
          <motion.path
            d="M0,22 Q60,-5 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,80 L0,80 Z"
            fill="rgba(135, 206, 235, 0.5)"
            stroke="none"
            animate={{
              d: [
                "M0,22 Q60,-5 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,80 L0,80 Z",
                "M0,22 Q60,38 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,80 L0,80 Z",
                "M0,22 Q60,-5 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,80 L0,80 Z",
              ]
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2
            }}
          />
          
          {/* Foam caps - layer 1 (primary) */}
          <motion.path
            d="M0,30 Q100,7 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,32 L0,32 Z"
            fill="rgba(255, 255, 255, 0.75)"
            stroke="none"
            animate={{
              d: [
                "M0,30 Q100,7 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,32 L0,32 Z",
                "M0,30 Q100,46 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,32 L0,32 Z",
                "M0,30 Q100,7 200,30 T400,30 T600,30 T800,30 T1000,30 T1200,30 L1200,32 L0,32 Z",
              ],
              opacity: [0.75, 0.9, 0.75]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Foam caps - layer 2 (secondary) */}
          <motion.path
            d="M0,25 Q120,2 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,27 L0,27 Z"
            fill="rgba(255, 255, 255, 0.6)"
            stroke="none"
            animate={{
              d: [
                "M0,25 Q120,2 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,27 L0,27 Z",
                "M0,25 Q120,40 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,27 L0,27 Z",
                "M0,25 Q120,2 240,25 T480,25 T720,25 T960,25 T1200,25 L1200,27 L0,27 Z",
              ],
              opacity: [0.6, 0.8, 0.6]
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4
            }}
          />
          
          {/* Fine foam - surface ripple highlights */}
          <motion.path
            d="M0,22 Q60,-3 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,23 L0,23 Z"
            fill="rgba(255, 255, 255, 0.45)"
            stroke="none"
            animate={{
              d: [
                "M0,22 Q60,-3 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,23 L0,23 Z",
                "M0,22 Q60,36 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,23 L0,23 Z",
                "M0,22 Q60,-3 120,22 T240,22 T360,22 T480,22 T600,22 T720,22 T840,22 T960,22 T1080,22 T1200,22 L1200,23 L0,23 Z",
              ],
              opacity: [0.45, 0.65, 0.45]
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2
            }}
          />
          
          {/* Water sparkles/reflections */}
          {[...Array(8)].map((_, i) => (
            <motion.circle
              key={i}
              cx={150 + i * 140}
              cy={15 + (i % 3) * 8}
              r="1.5"
              fill="url(#waterReflection)"
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0.5, 1.2, 0.5]
              }}
              transition={{
                duration: 2 + (i % 3),
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
            />
          ))}
        </svg>
      </div>

      {/* Scenery elements - ocean/port themed */}
      {/* <div className="scenery" style={{ left: `${-scrollProgress * 2}%` }}>
        <div className="scenery-item" style={{ left: '5%' }}>🏝️</div>
        <div className="scenery-item" style={{ left: '15%' }}>⛵</div>
        <div className="scenery-item" style={{ left: '25%' }}>🏝️</div>
        <div className="scenery-item" style={{ left: '40%' }}>🏭</div>
        <div className="scenery-item" style={{ left: '55%' }}>⛵</div>
        <div className="scenery-item" style={{ left: '65%' }}>🏝️</div>
        <div className="scenery-item" style={{ left: '75%' }}>🏢</div>
        <div className="scenery-item" style={{ left: '85%' }}>⛵</div>
        <div className="scenery-item" style={{ left: '95%' }}>🏝️</div>
        <div className="scenery-item" style={{ left: '110%' }}>🏬</div>
        <div className="scenery-item" style={{ left: '125%' }}>⛵</div>
        <div className="scenery-item" style={{ left: '135%' }}>🏝️</div>
        <div className="scenery-item" style={{ left: '150%' }}>⚙️</div>
      </div> */}
    </div>
  );
};

export default ScrollTruck;