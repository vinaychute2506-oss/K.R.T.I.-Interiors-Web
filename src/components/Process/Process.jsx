import React from 'react';
import styles from './Process.module.scss';
import {
  MessageSquareQuote,
  Ruler,
  Palette,
  Hammer,
  KeyRound
} from 'lucide-react';

const processSteps = [
  {
    num: "Step 01",
    icon: <MessageSquareQuote size={22} />,
    title: "Consultation",
    description: "In-depth discovery to understand your lifestyle, brand identity, spatial aspirations, and contracting requirements."
  },
  {
    num: "Step 02",
    icon: <Ruler size={22} />,
    title: "Technical Planning",
    description: "Precise space zoning, structural CAD drafting, MEP feasibility checks, and transparent itemized budget allocation."
  },
  {
    num: "Step 03",
    icon: <Palette size={22} />,
    title: "Bespoke Design",
    description: "Photorealistic 3D renders, physical material mood boards, custom joinery detailing, and final aesthetic sign-off."
  },
  {
    num: "Step 04",
    icon: <Hammer size={22} />,
    title: "Turnkey Execution",
    description: "On-site civil engineering, certified carpentry, HVAC installation, and rigorous quality checkpoints by dedicated site engineers."
  },
  {
    num: "Step 05",
    icon: <KeyRound size={22} />,
    title: "Final Handover",
    description: "Multi-point quality audit, deep sanitization, professional styling, and seamless key delivery to your ready luxury space."
  }
];

const Process = () => {
  return (
    <section id="process" className={`section ${styles.processSection}`}>
      <div className="container">
        <div className="section-header">
          <span className="tagline">Our Workflow</span>
          <h2>A Seamless 5-Step <span>Turnkey Process</span></h2>
          <p>
            We transform the complex contracting lifecycle into a transparent, structured, and enjoyable journey — from concept to move-in day.
          </p>
        </div>

        <div className={styles.timeline}>
          {processSteps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.stepHeader}>
                <div className={styles.iconBox}>
                  {step.icon}
                </div>
                <span className={styles.stepNum}>{step.num}</span>
              </div>
              <div className={styles.stepBody}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
