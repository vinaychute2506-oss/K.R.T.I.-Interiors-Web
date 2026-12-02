import React from 'react';
import styles from './Testimonials.module.scss';
import { Star, Quote } from 'lucide-react';

// DEMO PLACEHOLDER — Replace with verified client testimonials and photos after client approval
const testimonialsData = [
  {
    quote: "K.R.T.I. executed our 5,000 sq. ft. sea-facing duplex with absolute perfection. Their transparency with BOQ pricing and their adherence to our strict timeline was remarkable. Truly premier turnkey contractors.",
    name: "Rajesh Singhania",
    title: "Managing Director, Apex Holdings",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    quote: "From custom German modular kitchen ergonomics to multi-level acoustic false ceilings, every detail in our villa was handled effortlessly. We didn't have to worry about a single civil contractor issue.",
    name: "Meera & Vikram Oberoi",
    title: "Villa Homeowners, Alibaug",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
  },
  {
    quote: "The acoustic isolation and bespoke mahogany joinery across our legal suites exceeded all expectations. K.R.T.I. is without question the most professional interior contracting firm we have ever worked with.",
    name: "Aarav Mehta",
    title: "Senior Partner, Zenith Legal Advisory",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className={`section ${styles.testimonialsSection}`}>
      <div className="container">
        <div className="section-header">
          <span className="tagline">Client Praise • Sample Preview</span>
          <h2>Trusted by Discerning <span>Homeowners & Leaders</span></h2>
          <p>
            Read what our clients say about our contracting precision, design aesthetic, and post-handover commitment.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonialsData.map((item, index) => (
            <div key={index} className={styles.card}>
              <div>
                <div className={styles.quoteHeader}>
                  <div className={styles.quoteIconWrap}>
                    <Quote size={36} />
                  </div>
                  <div className={styles.stars}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#D4AF37" color="#D4AF37" />
                    ))}
                  </div>
                </div>
                <p className={styles.quoteText}>"{item.quote}"</p>
              </div>

              <div className={styles.author}>
                <img
                  src={item.avatar}
                  alt={item.name}
                  className={styles.avatar}
                  loading="lazy"
                />
                <div className={styles.info}>
                  <h4>{item.name}</h4>
                  <span>{item.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
