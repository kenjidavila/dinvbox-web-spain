'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

/**
 * Minimal intro: just the Dinvbox United Kingdom logo centred on the
 * #FEFEFE background. It fades in softly and is removed after 1.6s to
 * reveal the site (with the globe spinning in the background).
 */
export function IntroLogo() {
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    // Fade-in del logo
    const t1 = requestAnimationFrame(() => setOpacity(1));
    // Tras 1.6s, fade-out y desmontar
    const t2 = setTimeout(() => setOpacity(0), 1600);
    const t3 = setTimeout(() => setVisible(false), 2200);
    return () => {
      cancelAnimationFrame(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FEFEFE] transition-opacity duration-[600ms] ease-out"
      style={{ opacity }}
      aria-hidden="true"
    >
      <Image
        src="/logos/reino-unido.png"
        alt="Dinvbox United Kingdom"
        width={280}
        height={76}
        priority
        className="h-auto w-[200px] sm:w-[280px]"
      />
    </div>
  );
}
