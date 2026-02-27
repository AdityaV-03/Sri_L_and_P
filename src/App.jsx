import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Products from './components/Products';
import ProductStats from './components/ProductStats';
import CategoryProducts from './components/CategoryProducts';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollTruck from './components/ScrollTruck';
import WhatsAppButton from './components/WhatsAppButton';
import QuickInquiry from './components/QuickInquiry';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import './App.css';

function App() {
  return (
      <Router>
        <ScrollProgress />
        <Routes>
          <Route
            path="/"
            element={
              <div className="App">
                <Navbar />
                <Home />
                <About />
                <Products />
                <ProductStats />
                <Contact />
                <ScrollTruck />
                <WhatsAppButton />
                <QuickInquiry />
                <ScrollToTop />
                <Footer />
              </div>
            }
          />
          <Route
            path="/category/:categoryId"
            element={
              <div className="App">
                <Navbar />
                <CategoryProducts />
                <Footer />
                <ScrollToTop />
                <WhatsAppButton />
                <QuickInquiry />
              </div>
            }
          />
        </Routes>
      </Router>
  );
}

export default App;
