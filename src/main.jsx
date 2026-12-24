import { createRoot, hydrateRoot } from 'react-dom/client';
import { usePathname } from './navigation';
import { getPage } from './routes';

// Swaps the page when the URL changes, without a full page load
function App() {
  const Page = getPage(usePathname());
  return <Page />;
}

const root = document.getElementById('root');

if (root.firstElementChild) {
  // Production: the page was prerendered to HTML at build time
  hydrateRoot(root, <App />);
} else {
  // Dev server: index.html is empty
  createRoot(root).render(<App />);
}
