import React from 'react';
import About from '../components/About/About';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Process from '../components/Process/Process';

const AboutPage = () => {
  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ paddingTop: '120px', paddingBottom: '40px', textAlign: 'center' }}>
        <h1 className="heading-lg">About <span className="gold-text">K.R.T.I.</span></h1>
        <p className="subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Discover our legacy of excellence in luxury interior design and turnkey contracting.
        </p>
      </div>
      <About />
      <WhyChooseUs />
      <Process />
    </div>
  );
};

export default AboutPage;
