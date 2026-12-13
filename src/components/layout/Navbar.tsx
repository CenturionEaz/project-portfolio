import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown, Github, Linkedin, Twitter } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (id: string) => {
    if (location.pathname === '/') {
      return location.hash === `#${id}` || (!location.hash && id === 'home');
    }
    return location.pathname.includes('/more') && id === 'more';
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (dropdownOpen) setDropdownOpen(false);
  };

  const toggleDropdown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDropdownOpen(!dropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = () => {
      if (dropdownOpen) setDropdownOpen(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [dropdownOpen]);

  const handleSectionNavigation = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-background-secondary shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-accent-blue">Portfolio</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => handleSectionNavigation('home')} className={`nav-link ${isActive('home') ? 'active' : ''}`}>
              Home
            </button>
            <button onClick={() => handleSectionNavigation('about')} className={`nav-link ${isActive('about') ? 'active' : ''}`}>
              About Me
            </button>
            <button onClick={() => handleSectionNavigation('skills')} className={`nav-link ${isActive('skills') ? 'active' : ''}`}>
              Skills
            </button>
            <button onClick={() => handleSectionNavigation('education')} className={`nav-link ${isActive('education') ? 'active' : ''}`}>
              Education
            </button>
            <button onClick={() => handleSectionNavigation('projects')} className={`nav-link ${isActive('projects') ? 'active' : ''}`}>
              Projects
            </button>

            <div className="relative" onClick={toggleDropdown}>
              <button className={`nav-link flex items-center ${isActive('more') ? 'active' : ''}`}>
                More 
                <ChevronDown size={16} className="ml-1" />
              </button>
              <div className={`dropdown ${dropdownOpen ? 'open' : ''}`}>
                <div className="py-1">
                  <Link to="/more/contact" className="block px-4 py-2 text-sm hover:bg-background-accent">
                    Contact
                  </Link>
                  <Link to="/more/certifications" className="block px-4 py-2 text-sm hover:bg-background-accent">
                    Certifications
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <a href="https://github.com/CenturionEaz" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue transition-colors duration-300">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/pratyush-rai-lpu/" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue transition-colors duration-300">
                <Linkedin size={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue transition-colors duration-300">
                <Twitter size={20} />
              </a>
            </div>
          </nav>

          <button className="md:hidden text-text-primary focus:outline-none" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <motion.div
        className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          height: mobileMenuOpen ? 'auto' : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-background-secondary shadow-lg">
          <button onClick={() => handleSectionNavigation('home')} className="block w-full text-left px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md">
            Home
          </button>
          <button onClick={() => handleSectionNavigation('about')} className="block w-full text-left px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md">
            About Me
          </button>
          <button onClick={() => handleSectionNavigation('skills')} className="block w-full text-left px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md">
            Skills
          </button>
          <button onClick={() => handleSectionNavigation('education')} className="block w-full text-left px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md">
            Education
          </button>
          <button onClick={() => handleSectionNavigation('projects')} className="block w-full text-left px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md">
            Projects
          </button>

          <Link to="/more/contact" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md" onClick={toggleMobileMenu}>
            Contact
          </Link>
          <Link to="/more/certifications" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-background-accent rounded-md" onClick={toggleMobileMenu}>
            Certifications
          </Link>

          <div className="flex space-x-4 px-3 py-2">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue">
              <Linkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-blue">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Navbar;
