import React, { useState } from 'react';
import styles from './Contact.module.scss';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { submitLead } from '../../lib/leadsApi';
import { buildWhatsAppUrl, IS_WHATSAPP_CONFIGURED } from '../../lib/whatsapp';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Turnkey Residential',
    budget: 'To be discussed',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await submitLead({
        full_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.projectType,
        budget: formData.budget,
        message: formData.message,
        inquiry_type: 'contact'
      });
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'Turnkey Residential',
        budget: 'To be discussed',
        message: ''
      });
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className={`container ${styles.grid}`}>

        {/* LEFT: Contact Information — DEMO PLACEHOLDER: Replace with verified K.R.T.I. details after client approval */}
        <div className={styles.contactInfo}>
          <span className={styles.tagline}>Get in Touch</span>
          <h2>Let's Discuss Your <span>Architectural Vision</span></h2>
          <p className={styles.intro}>
            Whether you are conceptualizing a luxury penthouse, modernizing a corporate HQ, or requiring end-to-end turnkey civil execution — our principal engineers are ready to consult.
          </p>

          <div className={styles.infoCards}>
            <div className={styles.infoItem}>
              <div className={styles.icon}><MapPin size={22} /></div>
              <div className={styles.text}>
                <h4>Design Studio & HQ</h4>
                <span>Studio 402, K.R.T.I. Tower, Design Avenue, Lower Parel, Mumbai – 400013</span>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.icon}><Phone size={22} /></div>
              <div className={styles.text}>
                <h4>Consultation Hotline</h4>
                <span>+91 98765 43210 · +91 22 8899 7766</span>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.icon}><Mail size={22} /></div>
              <div className={styles.text}>
                <h4>Email Inquiries & BOQ</h4>
                <span>contact@krti-interiors.com · boq@krti-interiors.com</span>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.icon}><Clock size={22} /></div>
              <div className={styles.text}>
                <h4>Studio Operating Hours</h4>
                <span>Mon – Sat: 9:30 AM to 7:00 PM (Sunday by Appointment)</span>
              </div>
            </div>
          </div>

          {IS_WHATSAPP_CONFIGURED && (
            <div style={{ marginTop: '1.5rem' }}>
              <a
                href={buildWhatsAppUrl('Hello K.R.T.I. Interiors, I would like to schedule a consultation or request a BOQ estimate.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ color: '#1B365D', borderColor: '#1B365D', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <MessageCircle size={18} />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>
          )}
        </div>

        {/* RIGHT: Inquiry Form */}
        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successBox}>
              <CheckCircle2 size={54} />
              <h4>Consultation Request Received</h4>
              <p>
                Thank you for reaching out. Your project brief has been saved, and our senior project architect will review it and contact you within 24 business hours.
              </p>
              <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <>
              <h3>Book a Private Consultation</h3>
              <p className={styles.subText}>
                Fill out the brief below to request a tailored BOQ estimation or site inspection.
              </p>

              {errorMsg && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 14px', marginBottom: '16px', borderRadius: '8px', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', fontSize: '0.88rem' }}>
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text" id="name" name="name" required
                      placeholder="e.g. Rajesh Singhania"
                      value={formData.name} onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email" id="email" name="email" required
                      placeholder="e.g. rajesh@apex.com"
                      value={formData.email} onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel" id="phone" name="phone" required
                      placeholder="+91 98765 XXXXX"
                      value={formData.phone} onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="projectType">Scope of Work *</label>
                    <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange}>
                      <option value="Turnkey Residential">Complete Turnkey Residential</option>
                      <option value="Commercial Office">Commercial / Executive Office</option>
                      <option value="Interior Design & 3D">Bespoke Interior Design & 3D</option>
                      <option value="Renovation & Civil">Civil Contracting & Renovation</option>
                      <option value="Custom Modular Kitchen">Modular Kitchen & Joinery</option>
                    </select>
                  </div>

                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label htmlFor="budget">Estimated Project Budget</label>
                    <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
                      <option value="₹20L – ₹40L">₹20L – ₹40L ($25k – $50k)</option>
                      <option value="₹40L – ₹1.2Cr">₹40L – ₹1.2Cr ($50k – $150k)</option>
                      <option value="₹1.2Cr+">₹1.2Cr+ Luxury / Corporate ($150k+)</option>
                      <option value="To be discussed">To be discussed during consultation</option>
                    </select>
                  </div>

                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label htmlFor="message">Project Overview & Location *</label>
                    <textarea
                      id="message" name="message" required
                      placeholder="Describe your property, carpet area (sq. ft.), preferred timeline, and any specific design preferences..."
                      value={formData.message} onChange={handleChange}
                    />
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className={`btn btn-primary ${styles.submitBtn}`}>
                  <span>{isSubmitting ? 'Submitting Request...' : 'Submit Consultation Request'}</span>
                  <Send size={17} />
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </section>
  );
};

export default Contact;
