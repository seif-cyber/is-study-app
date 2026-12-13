// Content kept in Firestore (collection `content`), readable only by activated accounts.
// The build ships just the list of files and their hashes, never the text (see vite.config.js).
import manifest from 'virtual:content-manifest';
import { loadCloud } from './auth.js';

const files = (name) =>
  Object.fromEntries(
    Object.keys(manifest)
      .filter((p) => p.endsWith('/' + name))
      .map((p) => [p, () => loadCloud().then((m) => m.readContent(p, manifest[p])).then((t) => (name.endsWith('.json') ? JSON.parse(t) : t))]),
  );

export const lessonFiles = files('lesson.md');
export const summaryFiles = files('summary.md');
export const quizFiles = files('quiz.json');
export const cardFiles = files('cards.json');
export const essayFiles = files('essay.json');
export const glossaryFiles = files('glossary.json');
