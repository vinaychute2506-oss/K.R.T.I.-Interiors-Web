import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ConsultationModal from './components/ConsultationModal/ConsultationModal';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';

import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import ClientGuidePage from './pages/ClientGuidePage';
import NotFoundPage from './pages/NotFoundPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('Turnkey Solutions');

  const handleOpenModal = (serviceName = 'Turnkey Solutions') => {
    setModalService(serviceName);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Navbar onOpenModal={() => handleOpenModal('Turnkey Solutions')} />
        
        <main>
          <Routes>
            <Route path="/" element={<Home onOpenModal={handleOpenModal} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onOpenModal={handleOpenModal} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage onOpenModal={handleOpenModal} />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage onOpenModal={handleOpenModal} />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/client-guide" element={<ClientGuidePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        
        <Footer />
        <ConsultationModal 
          isOpen={modalOpen} 
          onClose={handleCloseModal} 
          initialService={modalService} 
        />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
