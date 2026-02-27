import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const formRef = useRef();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [flipped, setFlipped] = useState({ email: false, phone: false, social: false });
  const [formData, setFormData] = useState({
    company_name: '',
    email: '',
    contact_number: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleFlip = (card) => {
    if (isMobile) {
      setFlipped(prev => ({ ...prev, [card]: !prev[card] }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.company_name.trim()) {
      errors.company_name = 'Company name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!formData.contact_number.trim()) {
      errors.contact_number = 'Contact number is required';
    } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.contact_number)) {
      errors.contact_number = 'Invalid phone number';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }
    
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
  setFormErrors(errors);
  setTimeout(() => {
  setSubmitStatus({
    type: 'error',
    message: 'Please fix the errors in the form'
  });
  }, 8000);

  // Clear error message after 5 seconds
  setTimeout(() => {
    setSubmitStatus({ type: '', message: '' });
  }, 5000);

  return;
}
    
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {


      const result = await emailjs.send(
        'service_aoofz0k',
        'template_duyonrc',
        {
          from_name: formData.company_name,
          from_email: formData.email,
          contact_number: formData.contact_number,
          message: formData.message,
          to_email: 'lpexports2022@gmail.com'
        },
        'zFhS_PblPEMUaomHR'
      );

      setTimeout(() => {
      setSubmitStatus({
        type: 'success',
        message: '✅ Thank you! Your message has been sent successfully. We will get back to you soon.'
      });
      }, 8000);
      setFormData({
        company_name: '',
        email: '',
        contact_number: '',
        message: ''
      });
      setFormErrors({});
    } catch (error) {
      console.error('EmailJS Error:', error);
      setTimeout(() => {
      setSubmitStatus({
        type: 'error',
        message: '❌ Sorry, there was an error sending your message. Please try contacting us directly via email or phone.'
      });
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="contact-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Contact Us</h2>
          <p className="contact-intro">
            Get in touch with us for premium quality agricultural products. 
            We're here to serve your export and import needs.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="contact-info"
          >
            <div className={`info-card flip-card ${isMobile && flipped.email ? 'flipped' : ''}`} onClick={() => toggleFlip('email')}>
              <div className={`flip-card-inner ${isMobile ? 'mobile' : ''}`}>
                <div className="flip-card-front">
                  <div className="info-icon">✉️</div>
                  <h3>Email Us</h3>
                </div>
                <div className="flip-card-back">
                  <a href="mailto:lpexports2022@gmail.com">lpexports2022@gmail.com</a>
                  <p>We'll respond within 24 hours</p>
                </div>
              </div>
            </div>

            <div className={`info-card flip-card ${isMobile && flipped.phone ? 'flipped' : ''}`} onClick={() => toggleFlip('phone')}>
              <div className={`flip-card-inner ${isMobile ? 'mobile' : ''}`}>
                <div className="flip-card-front">
                  <div className="info-icon">📞</div>
                  <h3>Call or WhatsApp</h3>
                </div>
                <div className="flip-card-back">
                  <a href="tel:+919966857848">+91 9966857848</a>
                </div>
              </div>
            </div>

            <div className={`info-card flip-card social-links ${isMobile && flipped.social ? 'flipped' : ''}`} onClick={() => toggleFlip('social')}>
              <div className={`flip-card-inner ${isMobile ? 'mobile' : ''}`}>
                <div className="flip-card-front">
                  <div className="info-icon">🔗</div>
                  <h3>Connect With Us</h3>
                </div>
                <div className="flip-card-back">
                  <div className="social-buttons">
                    <a 
                      href="https://wa.me/919966857848" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-btn whatsapp"
                    >
                      WhatsApp
                    </a>
                    <a 
                      href="mailto:lpexports2022@gmail.com"
                      className="social-btn email"
                    >
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="contact-form-wrapper"
          >
            <h3>Send Us a Message</h3>
            <p className="form-subtitle">Fill out the form below and we'll get back to you shortly</p>
            
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="company_name">Company Name *</label>
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  className={formErrors.company_name ? 'error' : ''}
                  placeholder="Your Company Name"
                  aria-invalid={formErrors.company_name ? 'true' : 'false'}
                  aria-describedby={formErrors.company_name ? 'company_name_error' : undefined}
                />
                {formErrors.company_name && (
                  <span className="error-message" id="company_name_error">{formErrors.company_name}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email ID *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={formErrors.email ? 'error' : ''}
                  placeholder="your.email@company.com"
                  aria-invalid={formErrors.email ? 'true' : 'false'}
                  aria-describedby={formErrors.email ? 'email_error' : undefined}
                />
                {formErrors.email && (
                  <span className="error-message" id="email_error">{formErrors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact_number">Contact Number *</label>
                <input
                  type="tel"
                  id="contact_number"
                  name="contact_number"
                  value={formData.contact_number}
                  onChange={handleChange}
                  className={formErrors.contact_number ? 'error' : ''}
                  placeholder="+91 9876543210"
                  aria-invalid={formErrors.contact_number ? 'true' : 'false'}
                  aria-describedby={formErrors.contact_number ? 'contact_number_error' : undefined}
                />
                {formErrors.contact_number && (
                  <span className="error-message" id="contact_number_error">{formErrors.contact_number}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={formErrors.message ? 'error' : ''}
                  rows="5"
                  placeholder="Tell us about your requirements..."
                  aria-invalid={formErrors.message ? 'true' : 'false'}
                  aria-describedby={formErrors.message ? 'message_error' : undefined}
                ></textarea>
                {formErrors.message && (
                  <span className="error-message" id="message_error">{formErrors.message}</span>
                )}
              </div>

              {submitStatus.message && (
                <div className={`submit-status ${submitStatus.type}`}>
                  {submitStatus.message}
                </div>
              )}

              <motion.button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="why-choose-us"
        >
          <h3>Why Choose Sri L&P Food Exports?</h3>
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-icon">✅</span>
              <p>Premium Quality Products</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🚚</span>
              <p>Timely Delivery Worldwide</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">💰</span>
              <p>Competitive Pricing</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🤝</span>
              <p>Reliable Partnership</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">📋</span>
              <p>Complete Documentation</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🌱</span>
              <p>Sustainable Sourcing</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
