'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';

interface MouseParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

const MouseParallax = ({ children, speed = 0.05, className = '' }: MouseParallaxProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Calculate percentage from center
      const xPercent = (clientX - innerWidth / 2) / (innerWidth / 2);
      const yPercent = (clientY - innerHeight / 2) / (innerHeight / 2);

      // Apply smooth parallax movement
      gsap.to(element, {
        x: xPercent * 50 * speed,
        y: yPercent * 50 * speed,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [speed]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
};

export default MouseParallax;


