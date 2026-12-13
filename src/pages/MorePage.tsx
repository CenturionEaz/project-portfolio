import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Contact from '../components/sections/More/Contact';
import Certifications from '../components/sections/More/Certifications';

const MorePage = () => {
  const location = useLocation();
  
  useEffect(() => {
    const path = location.pathname.split('/')[2] || 'contact';
    const titles = {
      'contact': 'Contact | John Doe',
      'certifications': 'Certifications | John Doe'
    };
    document.title = titles[path as keyof typeof titles];
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === '/more') {
      window.location.href = '/more/contact';
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background-primary text-text-primary">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">More Information</h1>
            <div className="w-24 h-1 bg-accent-blue mx-auto mb-10"></div>
            
            <div className="flex justify-center mb-10">
              <nav className="flex flex-wrap justify-center space-x-2 sm:space-x-4 p-1 bg-background-secondary rounded-full">
                <Link
                  to="/more/contact"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    location.pathname.includes('/contact') 
                      ? 'bg-accent-blue text-black' 
                      : 'hover:bg-background-accent'
                  }`}
                >
                  Contact
                </Link>
                <Link
                  to="/more/certifications"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    location.pathname.includes('/certifications') 
                      ? 'bg-accent-blue text-black' 
                      : 'hover:bg-background-accent'
                  }`}
                >
                  Certifications
                </Link>
              </nav>
            </div>
          </motion.div>

          <Routes>
            <Route path="/" element={<Contact />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/certifications" element={<Certifications />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MorePage;