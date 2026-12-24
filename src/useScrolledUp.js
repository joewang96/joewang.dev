import { useEffect, useState } from 'react';

// Ignores tiny movements, like a finger resting on a trackpad
const MIN_DISTANCE = 4;

// Limits the position to the page, so bouncing past either end isn't a scroll
function getScrollY() {
  const { scrollHeight } = document.documentElement;
  const max = scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(window.scrollY, max));
}

// True after scrolling up, until scrolling down or reaching the top of the page
export default function useScrolledUp() {
  const [scrolledUp, setScrolledUp] = useState(false);

  useEffect(() => {
    let lastY = getScrollY();

    const update = () => {
      const y = getScrollY();
      if (y > 0 && Math.abs(y - lastY) < MIN_DISTANCE) return;
      setScrolledUp(y > 0 && y < lastY);
      lastY = y;
    };

    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return scrolledUp;
}
