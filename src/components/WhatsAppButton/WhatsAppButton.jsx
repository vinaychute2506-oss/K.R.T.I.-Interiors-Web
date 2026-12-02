import React from 'react';
import styles from './WhatsAppButton.module.scss';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, IS_WHATSAPP_CONFIGURED } from '../../lib/whatsapp';

const WhatsAppButton = () => {
  if (!IS_WHATSAPP_CONFIGURED) return null;

  const href = buildWhatsAppUrl(
    'Hello K.R.T.I. Interiors, I visited your website and would like to enquire about interior design & turnkey contracting.'
  );
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappFloat}
      aria-label="Chat with K.R.T.I. Interiors on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
