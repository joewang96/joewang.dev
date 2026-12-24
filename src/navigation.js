import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

const listeners = new Set();
const notify = () =>
  flushSync(() => listeners.forEach((listener) => listener()));

function subscribe(listener) {
  listeners.add(listener);
  // Back and forward buttons
  window.addEventListener('popstate', notify);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('popstate', notify);
  };
}

const getPathname = () => window.location.pathname;

export function navigate(href) {
  if (href !== getPathname()) {
    window.history.pushState(null, '', href);
    notify();
  }
  window.scrollTo(0, 0);
  // Move keyboard and screen reader focus to the new page
  document.getElementById('root').focus({ preventScroll: true });
}

export const usePathname = () =>
  useSyncExternalStore(subscribe, getPathname, getPathname);
