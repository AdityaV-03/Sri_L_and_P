import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Products.css';
import fruitsIcon from "../assets/fruits.jpg";
import pulsesIcon from "../assets/pulses.jpg";
import seedsNutsIcon from "../assets/seeds.jpg";
import spicesIcon from "../assets/spices.jpg";
import riceIcon from "../assets/rice.jpg";
import jaggeryIcon from "../assets/jaggery.png";

const Products = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const categories = [
    {
      id: 'fruits',
      name: 'Fruits',
      icon: fruitsIcon,
      description: 'Fresh, nutrient-rich fruits directly from premium farms across India. Naturally ripened and packed with vitamins and minerals for optimal health and taste.',
      count: 2
    },
    {
      id: 'pulses',
      name: 'Pulses',
      icon: pulsesIcon,
      description: 'Premium quality pulses rich in protein and essential nutrients. Perfect for nutrition, cooking, and food processing with excellent export standards.',
      count: 3
    },
    {
      id: 'seeds-nuts',
      name: 'Seeds & Nuts',
      icon: seedsNutsIcon,
      description: 'Premium seeds and nuts with rich nutrients and healthy fats. Perfect for snacking, cooking, and food processing with excellent quality.',
      count: 3
    },
    {
      id: 'spices',
      name: 'Spices',
      icon: spicesIcon,
      description: 'Premium aromatic spices with authentic flavor and natural aroma. Carefully selected and processed to maintain potency and quality for global markets.',
      count: 2
    },
    {
      id: 'rice',
      name: 'Rice',
      icon: riceIcon,
      description: 'Our rice is sortex cleaned, hygienically packed, and exported in compliance with international food safety regulations.',
      count: 2
    },
    {
      id: 'others',
      name: 'Others',
      icon: jaggeryIcon,
      description: 'Premium specialty products including traditional jaggery and jaggery powder. Pure, unrefined, and made with traditional methods for authentic taste.',
      count: 2
    }
  ];

  const handleViewProducts = (categoryId) => {

    const categoryUrl = `${window.location.origin}/#/category/${categoryId}`;
    window.open(categoryUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="products" className="products-section" ref={ref}>
      <div className="products-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Premium Products</h2>
          <p className="products-intro">
            We offer a wide range of premium agricultural products sourced directly from India's finest farms.
            Each product is carefully selected, quality-tested, and packaged to maintain freshness during global transit.
          </p>
        </motion.div>

        
        <div className="category-cards-section">
          <h3 className="category-section-title">Explore Our Categories</h3>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="category-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="category-badge">{category.count} Products</div>
                <div className="category-icon">
                <img
  src={category.icon}
  alt={category.name}
  className="fruit-img-small"
/>
                </div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <motion.button
                  className="view-products-btn"
                  onClick={() => handleViewProducts(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Products →
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Products;
