'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
}

const ParallaxSection = ({ children, className = '' }: ParallaxSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const layersRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Parallax effect for multiple layers with different speeds
      layersRef.current.forEach((layer, index) => {
        if (layer) {
          const speed = (index + 1) * 0.5;
          gsap.to(layer, {
            y: -100 * speed,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      {children}
    </section>
  );
};

export default ParallaxSection;


