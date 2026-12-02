'use client';

import { animate } from 'motion/mini';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export function LandingMascot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mascot = ref.current;
    if (!mascot?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animation = animate(mascot, {
      transform: ['translateY(0)', 'translateY(-6px)', 'translateY(0)'],
    }, { duration: 0.45, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] });
    return () => animation.cancel();
  }, []);

  return (
    <div ref={ref} className="mx-auto w-fit" data-slot="landing-mascot">
      <Image className="h-auto w-40 rounded-[22%] sm:w-64" src="/isodo-mascot.png" width={342} height={316} alt="" unoptimized preload />
    </div>
  );
}
