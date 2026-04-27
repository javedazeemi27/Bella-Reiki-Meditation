import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Services from './pages/Services';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import { LanguageProvider } from './context/LanguageContext';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <LanguageProvider>
        <div className="min-h-screen bg-white selection:bg-purple-100 flex flex-col font-sans">
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </LanguageProvider>
    </Router>
  );
}
