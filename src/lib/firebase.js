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

// When true, a new account must be activated by an admin (users/{uid}.access = true) before using the app.
export const requireAccess = env.VITE_REQUIRE_ACCESS === 'true';

// Contact shown to students whose account is waiting for activation.
export const contactInfo = env.VITE_CONTACT || '';

// Egyptian mobile number as 01xxxxxxxxx (accepts +20 / 0020 / Arabic digits), or null if it isn't one.
// firestore.rules checks the same pattern.
export function normalizePhone(raw) {
  const d = String(raw || '')
    .replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))
    .replace(/\D/g, '')
    .replace(/^(0020|20)(?=1)/, '0');
  return /^01[0125]\d{8}$/.test(d) ? d : null;
}

// Subscription price in EGP, shown on the sign-in page.
export const price = env.VITE_PRICE || '200';

// WhatsApp chat link for the contact number (local Egyptian numbers like 01xxxxxxxxx get the +20 code).
export function whatsappUrl(text = '') {
  const digits = contactInfo.replace(/\D/g, '');
  if (digits.length < 8) return null;
  const intl = digits.startsWith('0') ? '20' + digits.slice(1) : digits;
  return `https://wa.me/${intl}${text ? '?text=' + encodeURIComponent(text) : ''}`;
}
