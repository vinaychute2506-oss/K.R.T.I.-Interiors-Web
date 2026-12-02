import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <section
      className="section fade-in"
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '140px',
        paddingBottom: '90px',
        backgroundColor: '#F8F8F8'
      }}
    >
      <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
        <div
          style={{
            width: '68px',
            height: '68px',
            margin: '0 auto 24px',
            borderRadius: '50%',
            backgroundColor: '#FBF7ED',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#D4AF37'
          }}
        >
          <Compass size={32} />
        </div>

        <span className="tagline">Error 404</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '16px', color: '#1B365D' }}>
          Page Not <span>Found</span>
        </h1>
        <p style={{ color: '#666666', fontSize: '1.02rem', lineHeight: 1.7, marginBottom: '32px' }}>
          The page you are looking for may have been moved, renamed, or does not exist.
          Return to the homepage to explore our bespoke interior design and turnkey contracting services.
        </p>

        <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          <ArrowLeft size={18} />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
