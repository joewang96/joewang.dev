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
  const url = new URL(href, window.location.href);
  const isSamePage = url.pathname === getPathname();

  if (url.href !== window.location.href) {
    window.history.pushState(null, '', url);
    notify();
  }

  // Links like "/#work" go to that section, all others to the top of the page.
  // Keyboard and screen reader focus moves there too.
  const section = url.hash && document.getElementById(url.hash.slice(1));
  if (section) {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({
      behavior: isSamePage && !reduceMotion ? 'smooth' : 'instant',
    });
    section.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, 0);
    document.getElementById('root').focus({ preventScroll: true });
  }
}

export const usePathname = () =>
  useSyncExternalStore(subscribe, getPathname, getPathname);
