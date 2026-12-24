import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

// Keep components out of this file: live reload would start the app twice
const root = document.getElementById('root');

if (root.firstElementChild) {
  // Production: the page was prerendered to HTML at build time
  hydrateRoot(root, <App />);
} else {
  // Dev server: index.html is empty
  createRoot(root).render(<App />);
}
