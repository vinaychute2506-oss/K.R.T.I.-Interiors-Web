import React, { useState, useEffect } from 'react';
import { getBlogPosts } from '../lib/api';
import { ArrowRight, Calendar } from 'lucide-react';
import CTA from '../components/CTA/CTA';

const BlogPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getBlogPosts().then(setPosts);
  }, []);

  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ paddingTop: '120px', paddingBottom: '40px', textAlign: 'center' }}>
        <h1 className="heading-lg">Design <span className="gold-text">Journal</span></h1>
        <p className="subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Insights, trends, and architectural deep-dives from the K.R.T.I. design studio.
        </p>
      </div>

      <div className="container" style={{ paddingBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
          {posts.map((post, idx) => (
            <div key={idx} style={{ background: '#111', borderRadius: '12px', overflow: 'hidden', border: '1px solid #222', transition: 'transform 0.3s ease', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img 
                  src={post.featuredImage} 
                  alt={post.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#D4AF37', fontSize: '0.85rem', marginBottom: '12px' }}>
                  <Calendar size={14} /> {post.date}
                </div>
                <h3 style={{ color: '#FFF', fontSize: '1.25rem', marginBottom: '16px', lineHeight: 1.4 }}>{post.title}</h3>
                <p style={{ color: '#A0A0A0', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                  {post.excerpt}
                </p>
                <a href="#read-more" style={{ color: '#D4AF37', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 600 }}>
                  Read Article <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CTA />
    </div>
  );
};

export default BlogPage;
