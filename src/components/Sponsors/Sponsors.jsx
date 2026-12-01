import React, { useEffect, useState, useRef } from 'react';
import { getSponsors } from '../../lib/api';
import styles from './Sponsors.module.scss';
import { motion, useAnimation, useInView } from 'framer-motion';

const Sponsors = () => {
  const [sponsors, setSponsors] = useState([]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    getSponsors().then(setSponsors);
  }, []);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section className={styles.sponsorsSection} id="clients" ref={ref}>
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
        >
          <span className="subtitle-sm">Trusted By</span>
          <h2>Our <span className="gold-text">Partners</span> & Clients</h2>
        </motion.div>

        <div className={styles.marqueeContainer}>
          <div className={styles.marquee}>
            {[...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
              <div key={index} className={styles.sponsorItem}>
                <img src={sponsor.featuredImage} alt={sponsor.title} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
