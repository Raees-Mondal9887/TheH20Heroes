'use client';

import { useEffect } from 'react';

/**
 * Attaches an IntersectionObserver that adds the class `visible` to every
 * element matching `selector` when it enters the viewport.
 * Matches the behaviour of the vanilla-JS snippet in the /pages HTML files.
 */
export default function useScrollReveal(
  selector = '.section-title,.section-subtitle,.reveal',
  threshold = 0.18
) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold }
    );

    document.querySelectorAll(selector).forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [selector, threshold]);
}
