// Runs after `vite build`: renders every route to static HTML in dist/, so pages
// have their content and meta tags without needing JavaScript to run first.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'node_modules/.prerender');

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: ssrDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const { paths, render } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js'))
);
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

async function writePage(route, file) {
  const { head, html } = render(route);
  await fs.writeFile(
    path.join(dist, file),
    template
      .replace('<!--app-head-->', () => head)
      .replace('<!--app-html-->', () => html)
  );
  console.log(`prerendered ${route} -> dist/${file}`);
}

// Flat files: Netlify serves /action-builder from action-builder.html
for (const route of paths) {
  await writePage(
    route,
    route === '/' ? 'index.html' : `${route.slice(1)}.html`
  );
}
// Netlify serves this file for any unknown URL
await writePage('/404', '404.html');

await fs.rm(ssrDir, { recursive: true, force: true });
