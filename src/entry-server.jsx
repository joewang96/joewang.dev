import { renderToString } from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import { ROUTES, getPage } from './routes';

export const paths = Object.keys(ROUTES);

// React emits <title>, <meta> and <link> tags ahead of the page's own markup
const HEAD_TAGS = /^(?:<title>.*?<\/title>|<meta[^>]*>|<link[^>]*>)+/s;

// Used by scripts/prerender.js to turn a page into static HTML
export function render(path) {
  const Page = getPage(path);
  const sheet = new ServerStyleSheet();
  try {
    const markup = renderToString(sheet.collectStyles(<Page />));
    const [headTags] = markup.match(HEAD_TAGS) ?? [''];
    if (!headTags.includes('<title>')) {
      throw new Error(`No <title> rendered for ${path}. Is <SEO> missing?`);
    }
    return {
      head: headTags + sheet.getStyleTags(),
      html: markup.slice(headTags.length),
    };
  } finally {
    sheet.seal();
  }
}
