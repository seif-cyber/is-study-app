// Content bundled into the app (dev, GitHub Pages). Cloud builds swap this file for content-cloud.js (see vite.config.js).
export const lessonFiles = import.meta.glob('/content/*/*/*/lesson.md', { query: '?raw', import: 'default' });
export const summaryFiles = import.meta.glob('/content/*/*/*/summary.md', { query: '?raw', import: 'default' });
export const quizFiles = import.meta.glob('/content/*/*/*/quiz.json', { import: 'default' });
export const cardFiles = import.meta.glob('/content/*/*/*/cards.json', { import: 'default' });
export const essayFiles = import.meta.glob('/content/*/*/*/essay.json', { import: 'default' });
export const glossaryFiles = import.meta.glob('/content/*/*/*/glossary.json', { import: 'default' });
