import React from 'react';
import styles from './WhyChooseUs.module.scss';
import { 
  ShieldCheck, 
  Users, 
  Sparkles, 
  Clock, 
  Calculator, 
  HeartHandshake 
} from 'lucide-react';

const reasonsData = [
  {
    icon: <ShieldCheck size={30} />,
    title: "Quality Workmanship",
    description: "Uncompromising structural precision with certified materials, German hinges, and zero tolerance for shortcuts or sub-standard finishing."
  },
  {
    icon: <Users size={30} />,
    title: "Experienced Team",
    description: "Veteran civil contractors, award-winning interior architects, and dedicated site supervisors supervising every phase of your build."
  },
  {
    icon: <Sparkles size={30} />,
    title: "Modern Bespoke Designs",
    description: "Trend-setting contemporary aesthetics harmonized with timeless functional ergonomics, optimal spatial flow, and natural lighting."
  },
  {
    icon: <Clock size={30} />,
    title: "On-Time Delivery",
    description: "Strict milestone schedules tracked with weekly site progress reports and an uncompromising handover date commitment."
  },
  {
    icon: <Calculator size={30} />,
    title: "Transparent BOQ Pricing",
    description: "Comprehensive itemized Bill of Quantities quotations with zero hidden costs, clear material specifications, and strict budget adherence."
  },
  {
    icon: <HeartHandshake size={30} />,
    title: "100% Client Satisfaction",
    description: "Dedicated project concierge from day one, comprehensive post-handover warranty, and guaranteed long-term structural reliability."
  }
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className={`section ${styles.whySection}`}>
      <div className="container">
        <div className="section-header">
          <span className="tagline">The K.R.T.I. Advantage</span>
          <h2>Why Turnkey Homeowners & Corporate Leaders <span>Choose Us</span></h2>
          <p>
            We eliminate the traditional stress of contracting and renovations by combining impeccable design with disciplined engineering execution.
          </p>
        </div>

        <div className={styles.grid}>
          {reasonsData.map((item, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconCircle}>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
