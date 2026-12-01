import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Projects from '../components/Projects/Projects';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Process from '../components/Process/Process';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import ConsultationModal from '../components/ConsultationModal/ConsultationModal';

import Sponsors from '../components/Sponsors/Sponsors';

const Home = ({ onOpenModal }) => {
  return (
    <div className="home-page">
      <Hero onOpenModal={() => onOpenModal('Complete Interior & Turnkey Inquiry')} />
      <About />
      <Services onOpenModal={onOpenModal} />
      <Projects />
      <WhyChooseUs />
      <Process />
      <Sponsors />
      <Testimonials />
      <CTA onOpenModal={() => onOpenModal('Priority Consultation Inquiry')} />
      <Contact />
    </div>
  );
};

export default Home;
