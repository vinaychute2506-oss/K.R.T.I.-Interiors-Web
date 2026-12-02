// ==========================================================================
// K.R.T.I. Interiors — Centralized WhatsApp Click-to-Chat Configuration
// ==========================================================================
// Configure VITE_WHATSAPP_NUMBER in .env / GitHub Secrets with the official
// K.R.T.I. business WhatsApp number (including country code, e.g. 9198XXXXXXXX).

const PLACEHOLDER_NUMBERS = new Set(['919876543210', '9876543210', '0000000000']);
const RAW_WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '').trim();

export function sanitizePhoneForWhatsApp(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

const SANITIZED_COMPANY_NUMBER = sanitizePhoneForWhatsApp(RAW_WHATSAPP_NUMBER);

export const IS_WHATSAPP_CONFIGURED =
  Boolean(SANITIZED_COMPANY_NUMBER) &&
  SANITIZED_COMPANY_NUMBER.length >= 11 &&
  !PLACEHOLDER_NUMBERS.has(SANITIZED_COMPANY_NUMBER);

if (!IS_WHATSAPP_CONFIGURED && import.meta.env.DEV) {
  console.warn(
    '[K.R.T.I. Dev Notice] VITE_WHATSAPP_NUMBER is not configured or uses a placeholder. Company WhatsApp actions are hidden until an official business number is set.'
  );
}

export const WHATSAPP_NUMBER = IS_WHATSAPP_CONFIGURED ? SANITIZED_COMPANY_NUMBER : '';

export function buildWhatsAppUrl(
  message = 'Hello K.R.T.I. Interiors, I would like to discuss an interior design / turnkey contracting project.',
  targetPhone = WHATSAPP_NUMBER
) {
  const digits = sanitizePhoneForWhatsApp(targetPhone);
  if (!digits || PLACEHOLDER_NUMBERS.has(digits)) {
    return '';
  }
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encodedText}`;
}

export function buildLeadWhatsAppUrl(lead) {
  const name = lead?.full_name || 'there';
  const service = lead?.service || 'your interior project';
  const msg = `Hello ${name}, thank you for contacting K.R.T.I. Interior & Turnkey Contracting regarding ${service}. When would be a convenient time for a brief discussion?`;
  return buildWhatsAppUrl(msg, lead?.phone || '');
}
