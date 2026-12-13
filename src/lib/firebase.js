// Firebase is optional: the app only turns on sign-in and cloud sync when the
// VITE_FIREBASE_* variables are set at build time (see .env.example / docs/FIREBASE.md).
const env = import.meta.env;

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

export const firebaseEnabled = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

// WhatsApp contact shown to students (e.g. to free a device after changing phones).
export const contactInfo = env.VITE_CONTACT || '';

// WhatsApp chat link for the contact number (local Egyptian numbers like 01xxxxxxxxx get the +20 code).
export function whatsappUrl(text = '') {
  const digits = contactInfo.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const intl = digits.startsWith('0') ? '20' + digits.slice(1) : digits;
  return `https://wa.me/${intl}${text ? '?text=' + encodeURIComponent(text) : ''}`;
}
