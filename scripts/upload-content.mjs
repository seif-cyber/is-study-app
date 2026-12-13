// Uploads content/ to Firestore (collection `content`), where only activated students can read it.
// Needs a service account key: Firebase console -> Project settings -> Service accounts -> Generate new private key,
// saved as ./serviceAccount.json (never commit it). Usage: npm run upload:content
import fs from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { contentFiles, docId } from './content-manifest.mjs';

const KEY = process.env.GOOGLE_APPLICATION_CREDENTIALS || 'serviceAccount.json';
if (!fs.existsSync(KEY)) {
  console.error(`✗ ${KEY} not found. Download it from Firebase console -> Project settings -> Service accounts.`);
  process.exit(1);
}
initializeApp({ credential: cert(JSON.parse(fs.readFileSync(KEY, 'utf8'))) });
const db = getFirestore();
const col = db.collection('content');

const files = contentFiles();
const existing = new Map((await col.select('hash').get()).docs.map((d) => [d.id, d.get('hash')]));
const changed = files.filter((f) => existing.get(docId(f.path)) !== f.hash);
const keep = new Set(files.map((f) => docId(f.path)));
const removed = [...existing.keys()].filter((id) => !keep.has(id));

const ops = [
  ...changed.map((f) => (b) => b.set(col.doc(docId(f.path)), { text: f.text, hash: f.hash })),
  ...removed.map((id) => (b) => b.delete(col.doc(id))),
];
for (let i = 0; i < ops.length; i += 400) {
  const batch = db.batch();
  ops.slice(i, i + 400).forEach((op) => op(batch));
  await batch.commit();
}
console.log(`✓ content: ${files.length} files, ${changed.length} uploaded, ${removed.length} removed`);
