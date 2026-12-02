import React, { useState, useEffect } from 'react';
import { getProjects } from '../lib/api';
import { Link } from 'react-router-dom';
import styles from '../components/Projects/Projects.module.scss';
import CTA from '../components/CTA/CTA';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.serviceTypes?.includes(filter) || p.category === filter);

  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ paddingTop: '140px', paddingBottom: '24px', textAlign: 'center' }}>
        <h1 className="heading-lg">Featured <span className="gold-text">Portfolio</span></h1>
        <p className="subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Explore our signature executions across residential and commercial domains.
        </p>
      </div>

      <section className={`${styles.projects} container`} style={{ paddingTop: '20px', paddingBottom: '60px' }}>
        <div className={styles.filters} style={{ justifyContent: 'center' }}>
          {['All', 'Residential', 'Commercial', 'Turnkey'].map(cat => (
            <button 
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredProjects.map((project, idx) => (
            <Link to={`/projects/${project.slug}`} key={idx} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img 
                  src={project.featuredImage || "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80"} 
                  alt={`${project.title} — ${project.projectType} concept visual`} 
                />
                <div className={styles.overlay}>
                  <span>View Details</span>
                </div>
              </div>
              <div className={styles.cardInfo}>
                <span className={styles.category}>
                  {project.category}{project.isConcept ? ' • Concept Visual' : ''}
                </span>
                <h3 className={styles.title}>{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default ProjectsPage;
