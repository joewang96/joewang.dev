import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  // Dev serves index.html for every URL; the built site has one HTML file per page
  appType: isPreview ? 'mpa' : 'spa',
  server: { port: 3000 },
  // styled-components' CommonJS build doesn't import cleanly in Node, so bundle it
  // when prerendering
  ssr: { noExternal: ['styled-components'] },
}));
