import React, { useState, useEffect } from 'react';
import { getProjects } from '../../lib/api';
import { Link } from 'react-router-dom';
import styles from './Projects.module.scss';
import { MapPin, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    // Only fetch top 6 for the home page component
    getProjects(6).then(setProjects);
  }, []);

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(item => item.category === activeFilter || item.serviceTypes?.includes(activeFilter));

  return (
    <section id="projects" className={`section ${styles.projectsSection}`}>
      <div className="container">
        <div className="section-header">
          <span className="tagline">Our Portfolio</span>
          <h2>Featured <span>Craftsmanship</span></h2>
          <p>
            Explore our curated selection of high-end residential, corporate office, and turnkey contracting projects delivered across prime locations.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={styles.filters}>
          {['All', 'Residential', 'Commercial', 'Turnkey'].map(category => (
            <button
              key={category}
              className={`${styles.filterBtn} ${activeFilter === category ? styles.active : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category} Projects
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {filteredProjects.map((project, idx) => (
            <Link to={`/projects/${project.slug}`} key={idx} className={styles.card}>
              <img 
                src={project.featuredImage || "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80"} 
                alt={`${project.title} — ${project.projectType} concept visual`} 
                className={styles.image}
                loading="lazy"
              />
              <div className={styles.overlay}>
                <span className={styles.categoryBadge}>
                  {project.category}{project.isConcept ? ' • Concept' : ''}
                </span>
                <div className={styles.details}>
                  <h3>{project.title}</h3>
                  <div className={styles.location}>
                    <MapPin size={16} />
                    <span>{project.projectFields?.location || "India"}</span>
                  </div>
                  <span className={styles.viewMore}>
                    <span>View Project Scope</span>
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/projects" className="btn btn-outline" style={{ display: 'inline-flex', padding: '12px 32px' }}>
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
