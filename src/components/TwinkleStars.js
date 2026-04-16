'use client';

import { useEffect, useRef } from 'react';

export default function TwinkleStars() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.style.cssText = `
        position:absolute;
        color:#ffe55c;
        font-size:${10 + Math.random() * 14}px;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        animation:twinkle ${1.5 + Math.random() * 2.5}s ${Math.random() * 3}s ease-in-out infinite;
        pointer-events:none;
      `;
      s.textContent = '✦';
      el.appendChild(s);
    }
    return () => { if (el) el.innerHTML = ''; };
  }, []);

  return <div id="stars" ref={ref} aria-hidden="true" />;
}
