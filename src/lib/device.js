// One account = one phone + one computer. Each browser gets a random id kept on the device;
// the account remembers which id owns each slot (users/{uid}.devices.{mobile|pc}).
const KEY = 'isapp:device';

export function deviceId() {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) localStorage.setItem(KEY, (id = crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2)));
    return id;
  } catch {
    return 'no-storage';
  }
}

// Phones and tablets (Android, iPhone, iPad) count as the mobile; everything else is the computer.
export function deviceKind() {
  const ua = navigator.userAgent;
  const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return /Android|iPhone|iPad|iPod|Mobi/i.test(ua) || iPadOS ? 'mobile' : 'pc';
}

export const KIND_NAME = { mobile: 'الموبايل 📱', pc: 'الكمبيوتر 💻' };
