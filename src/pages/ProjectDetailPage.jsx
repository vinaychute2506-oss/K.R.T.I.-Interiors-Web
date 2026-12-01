import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProjectBySlug } from '../lib/api';
import { ArrowLeft, MapPin, Calendar, User } from 'lucide-react';
import CTA from '../components/CTA/CTA';

const ProjectDetailPage = ({ onOpenModal }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    getProjectBySlug(slug).then(data => {
      if (!data) navigate('/projects');
      setProject(data);
    });
  }, [slug, navigate]);

  if (!project) return <div style={{ paddingTop: '120px', textAlign: 'center' }}>Loading...</div>;

  const galleryImages = [];
  if (project.projectFields) {
    if (project.projectFields.image2) galleryImages.push(project.projectFields.image2);
    if (project.projectFields.image3) galleryImages.push(project.projectFields.image3);
    if (project.projectFields.image4) galleryImages.push(project.projectFields.image4);
  }

  return (
    <div className="page-container fade-in">
      {/* Hero Header */}
      <div style={{ position: 'relative', height: '60vh', width: '100%', marginTop: '80px' }}>
        <img 
          src={project.featuredImage} 
          alt={project.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0a0a0a, transparent, rgba(0,0,0,0.4))' }}></div>
        <div className="container" style={{ position: 'absolute', bottom: '40px', left: 0, right: 0 }}>
          <button 
            onClick={() => navigate('/projects')} 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#FFF', cursor: 'pointer', marginBottom: '24px', fontSize: '0.9rem', opacity: 0.8 }}
          >
            <ArrowLeft size={16} /> Back to Projects
          </button>
          <span style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 600 }}>{project.category}</span>
          <h1 className="heading-lg" style={{ marginTop: '8px', marginBottom: 0 }}>{project.title}</h1>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '60px' }}>
          
          {/* Main Content */}
          <div>
            <div 
              style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#CCC', marginBottom: '40px' }}
              dangerouslySetInnerHTML={{ __html: project.content }} 
            />
            
            {galleryImages.length > 0 && (
              <div style={{ marginTop: '40px' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#FFF' }}>Gallery</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {galleryImages.map((img, idx) => (
                    <img key={idx} src={img} alt={`Gallery ${idx+1}`} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Metadata */}
          <div>
            <div style={{ background: '#111', padding: '32px', borderRadius: '12px', border: '1px solid #222' }}>
              <h4 style={{ color: '#FFF', marginBottom: '24px', fontSize: '1.2rem', borderBottom: '1px solid #333', paddingBottom: '12px' }}>Project Scope</h4>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {project.projectFields?.client && (
                  <li>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4AF37', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}><User size={14} /> Client</span>
                    <span style={{ color: '#FFF' }}>{project.projectFields.client}</span>
                  </li>
                )}
                {project.projectFields?.location && (
                  <li>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4AF37', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}><MapPin size={14} /> Location</span>
                    <span style={{ color: '#FFF' }}>{project.projectFields.location}</span>
                  </li>
                )}
                {project.projectFields?.timeline && (
                  <li>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4AF37', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}><Calendar size={14} /> Timeline</span>
                    <span style={{ color: '#FFF' }}>{project.projectFields.timeline}</span>
                  </li>
                )}
              </ul>

              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '40px' }}
                onClick={() => onOpenModal(`Similar Project to ${project.title}`)}
              >
                Start Similar Project
              </button>
            </div>
          </div>

        </div>
      </div>

      <CTA />
    </div>
  );
};

export default ProjectDetailPage;
