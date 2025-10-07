'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);
  const shape3Ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Smooth and subtle parallax effects
      if (shape1Ref.current) {
        gsap.to(shape1Ref.current, {
          y: 150,
          x: -50,
          rotation: 45,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 2,
          },
        });
      }

      if (shape2Ref.current) {
        gsap.to(shape2Ref.current, {
          y: -120,
          x: 80,
          rotation: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 2.5,
          },
        });
      }

      if (shape3Ref.current) {
        gsap.to(shape3Ref.current, {
          y: 180,
          x: -40,
          scale: 1.2,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.8,
          },
        });
      }

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          y: 100,
          opacity: 0.02,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 3,
          },
        });
      }
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated grid background */}
      <div 
        ref={gridRef}
        className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-[0.02]"
      />
      
      {/* Floating shapes with parallax */}
      <div 
        ref={shape1Ref}
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
      />
      <div 
        ref={shape2Ref}
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />
      <div 
        ref={shape3Ref}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
      />
    </div>
  );
};

export default ParallaxBackground;

