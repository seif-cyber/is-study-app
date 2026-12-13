import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { manifest } from './scripts/content-manifest.mjs';

// GitHub Pages serves the app from /is-study-app/; Firebase Hosting serves it from / (VITE_BASE=/ in .env.firebase).
// Firebase builds keep the lessons out of the bundle and read them from Firestore (VITE_CONTENT=cloud, the default
// whenever Firebase is configured), so only activated accounts can get them.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const cloud = env.VITE_CONTENT ? env.VITE_CONTENT === 'cloud' : Boolean(env.VITE_FIREBASE_API_KEY);
  return {
    base: env.VITE_BASE || '/is-study-app/',
    resolve: {
      alias: { '#content-source': path.resolve(`src/lib/content-${cloud ? 'cloud' : 'local'}.js`) },
    },
    build: { sourcemap: false },
    plugins: [
      {
        name: 'content-manifest',
        resolveId: (id) => (id === 'virtual:content-manifest' ? '\0' + id : null),
        load: (id) => (id === '\0virtual:content-manifest' ? `export default ${JSON.stringify(manifest())};` : null),
      },
      {
        // link preview when the site is shared (WhatsApp, Facebook, Telegram...); needs the absolute site address
        name: 'share-preview',
        transformIndexHtml(html) {
          const site = (env.VITE_SITE_URL || '').replace(/\/$/, '');
          if (!site) return html;
          const title = 'مذاكرة علوم الحاسب — شرح وملخصات وامتحانات';
          const desc = 'شرح مبسط لكل محاضرة، ملخصات، امتحانات MCQ وفلاش كاردز. بيتثبت على موبايلك وبيشتغل أوفلاين. Created by Seif Hossam';
          const tags = [
            ['name', 'description', desc],
            ['property', 'og:type', 'website'],
            ['property', 'og:url', site + '/'],
            ['property', 'og:title', title],
            ['property', 'og:description', desc],
            ['property', 'og:image', site + '/og-image.jpg'],
            ['property', 'og:image:width', '1200'],
            ['property', 'og:image:height', '630'],
            ['property', 'og:locale', 'ar_EG'],
            ['name', 'twitter:card', 'summary_large_image'],
            ['name', 'twitter:image', site + '/og-image.jpg'],
            ['name', 'author', 'Seif Hossam'],
          ];
          return html.replace('</head>', tags.map(([k, n, v]) => `    <meta ${k}="${n}" content="${v}" />\n`).join('') + '  </head>');
        },
      },
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['icon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: 'IS Study App — مذاكرة IS',
          short_name: 'IS Study',
          description: 'شرح محاضرات وسكاشن قسم IS + اختبارات MCQ ومراجعات',
          lang: 'ar',
          dir: 'rtl',
          theme_color: '#1d4ed8',
          background_color: '#0f172a',
          display: 'standalone',
          start_url: './',
          scope: './',
          icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,webp,jpg,woff2,woff}'],
          maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        },
      }),
    ],
  };
});
