import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceBySlug } from '../lib/api';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import CTA from '../components/CTA/CTA';

const ServiceDetailPage = ({ onOpenModal }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);

  useEffect(() => {
    getServiceBySlug(slug).then(data => {
      if (!data) navigate('/services');
      setService(data);
    });
  }, [slug, navigate]);

  if (!service) return <div style={{ paddingTop: '120px', textAlign: 'center' }}>Loading...</div>;

  return (
    <div className="page-container fade-in">
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
        <button 
          onClick={() => navigate('/services')} 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#D4AF37', cursor: 'pointer', marginBottom: '40px', fontSize: '1rem', fontWeight: '500' }}
        >
          <ArrowLeft size={16} /> Back to Services
        </button>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <h1 className="heading-lg" style={{ marginBottom: '24px' }}>{service.title}</h1>
            <p className="subtitle" style={{ marginBottom: '32px' }}>{service.description}</p>
            
            <h3 style={{ color: '#FFF', fontSize: '1.25rem', marginBottom: '16px' }}>Service Highlights</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#A0A0A0' }}><CheckCircle2 size={18} color="#D4AF37" /> End-to-end execution and management</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#A0A0A0' }}><CheckCircle2 size={18} color="#D4AF37" /> Premium material sourcing and finishing</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#A0A0A0' }}><CheckCircle2 size={18} color="#D4AF37" /> Dedicated project supervisor</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#A0A0A0' }}><CheckCircle2 size={18} color="#D4AF37" /> Strict adherence to delivery timelines</li>
            </ul>
            
            <button className="btn btn-primary" onClick={() => onOpenModal(service.title)}>
              Inquire About This Service
            </button>
          </div>
          <div style={{ borderRadius: '12px', overflow: 'hidden', height: '500px', position: 'relative' }}>
            <img 
              src={service.backgroundImage || "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80"} 
              alt={service.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.8), transparent)' }}></div>
          </div>
        </div>
      </div>
      <CTA onOpenModal={() => onOpenModal(service.title)} />
    </div>
  );
};

export default ServiceDetailPage;
