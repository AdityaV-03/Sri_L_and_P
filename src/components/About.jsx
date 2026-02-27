import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: '🌾',
      title: 'Direct from Farms',
      description: 'We work directly with farmers to source the freshest and highest quality produce.'
    },
    {
      icon: '🌍',
      title: 'Global Reach',
      description: 'Exporting premium agricultural products to over 15 countries worldwide.'
    },
    {
      icon: '✅',
      title: 'Quality Assured',
      description: 'Rigorous quality checks at every stage ensure only the best products reach you.'
    },
    {
      icon: '🤝',
      title: 'Fair Trade',
      description: 'Supporting farmers with fair prices and sustainable farming practices.'
    },
    {
      icon: '📦',
      title: 'Efficient Logistics',
      description: 'State-of-the-art packaging and transportation to maintain freshness.'
    },
    {
      icon: '💚',
      title: 'Sustainable',
      description: 'Committed to environmentally friendly and sustainable agricultural practices.'
    }
  ];

  return (
    <section id="about" className="about-section" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="about-container"
      >
        <h2 className="section-title">About Us</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              <strong>Sri L&P Food Exports and Imports</strong> is your trusted partner in connecting 
              the richness of Indian agriculture to global markets. We specialize in exporting premium 
              quality agricultural products including fresh fruits, pulses, spices, and all food products.
            </p>
            <p>
              With deep roots in farming communities across India, we understand the importance of 
              quality, freshness, and sustainability. Our mission is to bridge the gap between farmers 
              and international buyers, ensuring fair trade practices while delivering excellence.
            </p>
            <p>
              From the fertile farms of India to tables across the globe, we maintain the highest 
              standards of quality control, packaging, and logistics. Our commitment to excellence 
              has made us a preferred choice for buyers seeking authentic, premium Indian agricultural products.
            </p>
          </div>

          <div className="mission-vision">
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ delay: 0.3, duration: 0.6 }}
    className="mission-box"
  >
    <h3>🎯 Our Mission</h3>
    <p>
      To empower farmers by connecting them with global markets while ensuring 
      international buyers receive the finest quality agricultural products from India.
    </p>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ delay: 0.5, duration: 0.6 }}
    className="vision-box"
  >
    <h3>🔭 Our Vision</h3>
    <p>
      To be the leading agricultural export company that sets the standard for 
      quality, sustainability, and fair trade in the global marketplace.
    </p>
  </motion.div>
</div>

{/* License Information Block */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ delay: 0.7, duration: 0.6 }}
  className="license-block"
>
  <div className="license-content">
    <span className="license-icon">📋</span>
    <div className="license-text">
      <h4>End-to-End Documentation Support</h4>
      <p>
        We take care of all export-import licenses, documentation, and customs clearance, 
        ensuring a hassle-free trading experience for our global partners.
      </p>
    </div>
  </div>
</motion.div>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 * index, duration: 0.5 }}
              className="feature-card"
            >
              <div className="feature-icon">{feature.icon}</div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
