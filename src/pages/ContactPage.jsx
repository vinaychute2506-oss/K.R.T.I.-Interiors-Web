import React from 'react';
import Contact from '../components/Contact/Contact';

const ContactPage = () => {
  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ paddingTop: '120px', paddingBottom: '20px', textAlign: 'center' }}>
        <h1 className="heading-lg">Get in <span className="gold-text">Touch</span></h1>
        <p className="subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Schedule a consultation with our design architects and execution experts.
        </p>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;
