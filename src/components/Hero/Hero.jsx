import React from 'react';
import styles from './Hero.module.scss';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const Hero = ({ onOpenModal }) => {
  return (
    <section
      id="home"
      className={styles.hero}
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85')`
      }}
    >
      {/* Main Content */}
      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className={styles.badge}>
            <Sparkles size={14} />
            <span>Premier Turnkey Contractors</span>
          </div>
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
        >
          Crafting Exceptional <span>Interior Spaces</span>
        </motion.h1>

        <motion.div
          className={styles.divider}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          <span>✦</span>
        </motion.div>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
        >
          Residential &nbsp;•&nbsp; Commercial &nbsp;•&nbsp; Turnkey Projects
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5, ease: 'easeOut' }}
        >
          <a href="#projects" className="btn btn-primary">
            <span>Explore Projects</span>
            <ArrowRight size={17} />
          </a>
          <a
            href="#contact"
            className="btn btn-outline"
            onClick={(e) => {
              if (onOpenModal) {
                e.preventDefault();
                onOpenModal();
              }
            }}
          >
            <span>Contact Us</span>
          </a>
        </motion.div>
      </div>

      {/* Floating Statistics Bar */}
      <div className={styles.statsBar}>
        <div className={`container ${styles.statsGrid}`}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>18+</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Years of Excellence</span>
              <span className={styles.statSub}>Contracting & Design</span>
            </div>
          </div>

          <div className={styles.statItem}>
            <div className={styles.statNumber}>350+</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>Spaces Delivered</span>
              <span className={styles.statSub}>Residential & Corporate</span>
            </div>
          </div>

          <div className={styles.statItem}>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>On-Time Handover</span>
              <span className={styles.statSub}>Guaranteed Milestone Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
