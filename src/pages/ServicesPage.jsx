import React, { useEffect, useState } from 'react';
import { getServices } from '../lib/api';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA/CTA';
// Re-using the styles from the Services component
import styles from '../components/Services/Services.module.scss';

const ServicesPage = ({ onOpenModal }) => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ paddingTop: '120px', paddingBottom: '20px', textAlign: 'center' }}>
        <h1 className="heading-lg">Our <span className="gold-text">Services</span></h1>
        <p className="subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Comprehensive interior architecture and turnkey solutions designed for luxury and durability.
        </p>
      </div>
      
      <section className={`${styles.services} container`} style={{ paddingTop: '20px' }}>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>
                <div className={styles.iconBox}>✦</div>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.description}</p>
              <Link to={`/services/${service.slug}`} className={styles.cardLink}>
                Explore Service <ArrowRight size={16} />
              </Link>
              <div className={styles.goldBar}></div>
            </div>
          ))}
        </div>
      </section>
      
      <CTA onOpenModal={() => onOpenModal('Service Inquiry')} />
    </div>
  );
};

export default ServicesPage;
