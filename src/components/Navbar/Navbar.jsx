import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.scss';
import { ArrowRight } from 'lucide-react';

const Navbar = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path ? styles.activeLink : '';

  const isHomePage = location.pathname === '/';
  const shouldBeScrolled = !isHomePage || scrolled;

  return (
    <>
      <header className={`${styles.header} ${shouldBeScrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.navContainer}`}>
          {/* Logo */}
          <Link to="/" className={styles.logo}>
            <img src="/logo.svg" alt="K.R.T.I. Interiors" className={styles.logoImg} onError={(e) => {
              // Fallback to text if the user hasn't saved the logo image yet
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }} />
            <div className={styles.logoFallback} style={{ display: 'none', flexDirection: 'column', lineHeight: 1 }}>
              <span className={styles.logoText}>K.R.T.I.</span>
              <span className={styles.logoSub}>Interiors</span>
            </div>
          </Link>

          {/* Desktop & Mobile Menu */}
          <nav className={`${styles.navLinks} ${mobileOpen ? styles.mobileOpen : ''}`}>
            <Link to="/" className={isActive('/')} onClick={handleNavClick}>Home</Link>
            <Link to="/about" className={isActive('/about')} onClick={handleNavClick}>About</Link>
            <Link to="/services" className={isActive('/services')} onClick={handleNavClick}>Services</Link>
            <Link to="/projects" className={isActive('/projects')} onClick={handleNavClick}>Projects</Link>
            <Link to="/blog" className={isActive('/blog')} onClick={handleNavClick}>Journal</Link>
            <Link to="/contact" className={isActive('/contact')} onClick={handleNavClick}>Contact</Link>
            
            <button 
              className={`btn btn-primary ${styles.ctaButton}`}
              onClick={() => {
                handleNavClick();
                if (onOpenModal) onOpenModal();
              }}
            >
              <span>Get a Quote</span>
              <ArrowRight size={16} />
            </button>
          </nav>

          {/* Hamburger Icon */}
          <button 
            className={`${styles.hamburger} ${mobileOpen ? styles.active : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Backdrop overlay for mobile menu */}
      <div 
        className={`${styles.overlay} ${mobileOpen ? styles.show : ''}`} 
        onClick={() => setMobileOpen(false)} 
      />
    </>
  );
};

export default Navbar;
