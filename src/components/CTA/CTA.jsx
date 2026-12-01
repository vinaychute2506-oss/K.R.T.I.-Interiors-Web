import React from 'react';
import styles from './CTA.module.scss';
import { ArrowRight } from 'lucide-react';

const CTA = ({ onOpenModal }) => {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.textGroup}>
            <span className={styles.tag}>Turnkey Perfection Awaits</span>
            <h2>
              Ready to Build Your <span>Dream Space?</span>
            </h2>
            <p>
              Schedule a private consultation with our principal interior architects and senior contracting engineers. Let us turn your vision into an enduring reality.
            </p>
          </div>

          <div className={styles.buttonGroup}>
            <button 
              className="btn btn-primary"
              onClick={() => {
                if (onOpenModal) onOpenModal();
                else {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span>Get in Touch</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
