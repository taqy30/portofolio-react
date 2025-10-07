'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxWrapperProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  scale?: boolean;
  rotate?: boolean;
  className?: string;
}

const ParallaxWrapper = ({ 
  children, 
  speed = 0.5, 
  direction = 'up',
  scale = false,
  rotate = false,
  className = '' 
}: ParallaxWrapperProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const animation: gsap.TweenVars = {};
    
    // Set movement direction
    switch (direction) {
      case 'up':
        animation.y = -100 * speed;
        break;
      case 'down':
        animation.y = 100 * speed;
        break;
      case 'left':
        animation.x = -100 * speed;
        break;
      case 'right':
        animation.x = 100 * speed;
        break;
    }

    // Add scale effect if enabled
    if (scale) {
      animation.scale = 1 + (speed * 0.2);
    }

    // Add rotation if enabled
    if (rotate) {
      animation.rotation = 360 * speed;
    }

    const ctx = gsap.context(() => {
      gsap.to(element, {
        ...animation,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 3, // Ultra smooth parallax
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [speed, direction, scale, rotate]);

  return (
    <div 
      ref={elementRef} 
      className={`parallax-element ${className}`}
      data-parallax="true"
      data-speed={speed}
    >
      {children}
    </div>
  );
};

export default ParallaxWrapper;

