import React, { useState, useEffect } from 'react';
import { getServices } from '../../lib/api';
import { Link } from 'react-router-dom';
import styles from './Services.module.scss';
import { ArrowRight, Home, Building, Sofa, Hammer } from 'lucide-react';

const iconMap = {
  Home: <Home size={26} />,
  Building: <Building size={26} />,
  Sofa: <Sofa size={26} />,
  Hammer: <Hammer size={26} />
};

const Services = ({ onOpenModal }) => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  return (
    <section id="services" className={`section ${styles.servicesSection}`}>
      <div className="container">
        <div className="section-header">
          <span className="tagline">Our Expertise</span>
          <h2>Bespoke Contracting & <span>Turnkey Services</span></h2>
          <p>
            From conceptual architectural sketches to flawless on-site execution, 
            we manage every dimension of your interior transformation with uncompromising rigor.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div>
                <div className={styles.iconWrapper}>
                  {iconMap[service.icon] || <Home size={26} />}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <Link 
                to={`/services/${service.slug}`}
                className={styles.arrowLink}
              >
                <span>View Full Scope</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/services" className="btn btn-outline" style={{ display: 'inline-flex', padding: '12px 32px' }}>
            View All Specialized Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
