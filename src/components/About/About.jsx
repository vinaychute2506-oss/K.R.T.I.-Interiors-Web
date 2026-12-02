import React from 'react';
import { Link } from 'react-router-dom';
import styles from './About.module.scss';
import { Target, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className={`section ${styles.aboutSection}`}>
      <div className={`container ${styles.grid}`}>
        {/* Left Column: Image & Experience Badge */}
        <div className={styles.imageWrapper}>
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85" 
            alt="Luxury Interior Living Room crafted by K.R.T.I." 
            className={styles.mainImage}
            loading="lazy"
          />
          <div className={styles.experienceBadge}>
            <div className={styles.badgeNum}>18+</div>
            <div className={styles.badgeText}>Years of Turnkey Craftsmanship & Contracting</div>
          </div>
          <div className={styles.goldFrame} />
        </div>

        {/* Right Column: Text Content & Mission/Vision */}
        <div className={styles.content}>
          <span className={styles.tagline}>About K.R.T.I.</span>
          <h2>
            Where Architectural Precision Meets <span>Luxury Elegance</span>
          </h2>
          <p className={styles.description}>
            Founded on the pillars of bespoke craftsmanship and engineering integrity, 
            <strong> K.R.T.I. Interior & Contracting Co.</strong> transforms raw spaces into curated masterpieces. 
            We seamlessly integrate architectural planning, custom structural fabrication, and luxury interior design into a single, flawless turnkey experience.
          </p>

          {/* Mission & Vision Cards */}
          <div className={styles.cards}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>
                <Target size={22} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To deliver uncompromising interior transformations with rigorous structural precision, 
                premium materials, and guaranteed on-time turnkey execution.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon}>
                <Compass size={22} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To remain the most trusted name in bespoke residential and corporate interior contracting across global metropolitan standards.
              </p>
            </div>
          </div>

          {/* Core Checkpoints */}
          <div className={styles.checklist}>
            <div className={styles.checkItem}>
              <CheckCircle2 size={18} />
              <span>Zero-Hassle Turnkey Management</span>
            </div>
            <div className={styles.checkItem}>
              <CheckCircle2 size={18} />
              <span>Certified German & Italian Hardware</span>
            </div>
            <div className={styles.checkItem}>
              <CheckCircle2 size={18} />
              <span>Transparent BOQ Pricing</span>
            </div>
          </div>

          <Link to="/services" className="btn btn-primary">
            <span>Explore Our Expertise</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
