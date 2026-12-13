// Lists the lesson files under content/ with a short hash of each one.
// Shared by vite.config.js (cloud builds ship only this list, never the text) and upload-content.mjs.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const ROOT = 'content';
const KINDS = ['lesson.md', 'summary.md', 'quiz.json', 'cards.json', 'essay.json', 'glossary.json'];

// '/content/t1/is/lec01/lesson.md' -> 't1__is__lec01__lesson.md' (Firestore document id)
export const docId = (p) => p.replace(/^\/content\//, '').replaceAll('/', '__');

export function contentFiles() {
  const out = [];
  for (const term of fs.readdirSync(ROOT))
    for (const course of fs.readdirSync(path.join(ROOT, term))) {
      const cdir = path.join(ROOT, term, course);
      if (!fs.statSync(cdir).isDirectory()) continue;
      for (const unit of fs.readdirSync(cdir)) {
        const udir = path.join(cdir, unit);
        if (!fs.statSync(udir).isDirectory()) continue;
        for (const f of KINDS) {
          const file = path.join(udir, f);
          if (!fs.existsSync(file)) continue;
          const text = fs.readFileSync(file, 'utf8');
          out.push({ path: `/content/${term}/${course}/${unit}/${f}`, text, hash: crypto.createHash('sha1').update(text).digest('hex').slice(0, 12) });
        }
      }
    }
  return out;
}

// { '/content/t1/is/lec01/lesson.md': '<hash>', ... }
export const manifest = () => Object.fromEntries(contentFiles().map((f) => [f.path, f.hash]));
