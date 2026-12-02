import React, { useState, useEffect } from 'react';
import styles from './ConsultationModal.module.scss';
import { X, Send, CheckCircle2 } from 'lucide-react';

const ConsultationModal = ({ isOpen, onClose, initialService }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService || 'Turnkey Solutions',
    details: ''
  });

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={handleClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {submitted ? (
          <div className={styles.successBox}>
            <CheckCircle2 size={54} />
            <h4>Thank You! (Website Demo)</h4>
            <p>
              This is a frontend website demo — no enquiry was sent or stored. Your selected interest (<strong>{formData.service}</strong>) was captured locally for preview.
            </p>
            <button className="btn btn-primary" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <span className={styles.tag}>Priority Consultation</span>
            <h3>Request a Quote & BOQ</h3>
            <p className={styles.subText}>
              Share your project requirements for <strong>{formData.service || 'Turnkey Contracting'}</strong>.
            </p>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="modal-name">Full Name *</label>
                  <input 
                    type="text" 
                    id="modal-name" 
                    required 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="modal-phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="modal-phone" 
                    required 
                    placeholder="+91 98765 XXXXX" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="modal-email">Email Address *</label>
                  <input 
                    type="email" 
                    id="modal-email" 
                    required 
                    placeholder="email@example.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="modal-service">Primary Interest *</label>
                  <select 
                    id="modal-service" 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="Interior Design">Interior Design</option>
                    <option value="Modular Kitchen">Modular Kitchen</option>
                    <option value="Office Interiors">Office Interiors</option>
                    <option value="False Ceiling">False Ceiling</option>
                    <option value="Furniture Design">Furniture Design</option>
                    <option value="Renovation">Renovation</option>
                    <option value="Lighting Design">Lighting Design</option>
                    <option value="Turnkey Solutions">Turnkey Solutions</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="modal-details">Project Brief</label>
                  <textarea 
                    id="modal-details" 
                    placeholder="Approximate carpet area, property location, timeline requirements..."
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                  />
                </div>
              </div>

              <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                <span>Request Custom Quote</span>
                <Send size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ConsultationModal;
