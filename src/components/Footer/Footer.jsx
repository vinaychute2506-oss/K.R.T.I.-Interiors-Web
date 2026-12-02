import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';
import {
  Compass,
  MapPin,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Summary */}
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>K</div>
              <div className={styles.logoContent}>
                <span className={styles.logoText}>K.R.T.I.</span>
                <span className={styles.logoSub}>Interiors & Contracting</span>
              </div>
            </Link>
            <p className={styles.aboutText}>
              Premier interior contracting and bespoke architectural firm. Residential luxury, corporate offices, and complete turnkey execution with guaranteed milestone delivery.
            </p>
            {/* DEMO PLACEHOLDER — Replace social links with verified K.R.T.I. profiles after client approval */}
            <div className={styles.socials}>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* Houzz / Pinterest style */}
              <a href="https://houzz.com" target="_blank" rel="noreferrer" aria-label="Houzz">
                <Compass size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className={styles.linkCol}>
            <h4>Quick Navigation</h4>
            <ul>
              <li><Link to="/"><ChevronRight size={12} />Home</Link></li>
              <li><Link to="/about"><ChevronRight size={12} />About Us</Link></li>
              <li><Link to="/services"><ChevronRight size={12} />Expertise & Services</Link></li>
              <li><Link to="/projects"><ChevronRight size={12} />Featured Portfolio</Link></li>
              <li><Link to="/blog"><ChevronRight size={12} />Design Journal</Link></li>
              <li><Link to="/contact"><ChevronRight size={12} />Consultation & BOQ</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className={styles.linkCol}>
            <h4>Primary Services</h4>
            <ul>
              <li><Link to="/services/residential-interiors"><ChevronRight size={12} />Bespoke Interior Design</Link></li>
              <li><Link to="/services/residential-interiors"><ChevronRight size={12} />Custom Modular Kitchens</Link></li>
              <li><Link to="/services/commercial-interiors"><ChevronRight size={12} />Corporate Office Interiors</Link></li>
              <li><Link to="/services/commercial-interiors"><ChevronRight size={12} />Architectural False Ceilings</Link></li>
              <li><Link to="/services/bespoke-furniture-joinery"><ChevronRight size={12} />Bespoke Furniture Joinery</Link></li>
              <li><Link to="/services/turnkey-renovations"><ChevronRight size={12} />Civil Renovation Overhaul</Link></li>
              <li><Link to="/services/turnkey-renovations"><ChevronRight size={12} />Complete Turnkey Contracting</Link></li>
            </ul>
          </div>

          {/* Contact Details — DEMO PLACEHOLDER: Replace with verified K.R.T.I. contact info after client approval */}
          <div className={styles.contactCol}>
            <h4>Corporate Headquarters</h4>
            <div className={styles.contactList}>
              <div className={styles.item}>
                <MapPin size={17} />
                <span>Studio 402, K.R.T.I. Tower, Design Avenue, Lower Parel, Mumbai – 400013</span>
              </div>
              <div className={styles.item}>
                <Phone size={17} />
                <span>+91 98765 43210<br />+91 22 8899 7766</span>
              </div>
              <div className={styles.item}>
                <Mail size={17} />
                <span>contact@krti-interiors.com<br />boq@krti-interiors.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} K.R.T.I. Interior & Turnkey Contracting Co. All rights reserved.</p>
          <div className={styles.links}>
            <Link to="/services">Services</Link>
            <Link to="/projects">Portfolio</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
