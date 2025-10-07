'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
  scale?: boolean;
}

const ParallaxImage = ({ 
  src, 
  alt, 
  speed = 0.5, 
  className = '',
  scale = true 
}: ParallaxImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    
    if (!container || !image || !isLoaded) return;

    const ctx = gsap.context(() => {
      const animation: gsap.TweenVars = {
        y: -100 * speed,
        ease: 'none',
      };

      if (scale) {
        animation.scale = 1.2;
      }

      gsap.to(image, {
        ...animation,
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [speed, scale, isLoaded]);

  return (
    <div 
      ref={containerRef} 
      className={`relative overflow-hidden ${className}`}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className="w-full h-full object-cover will-change-transform"
        style={{ 
          transform: scale ? 'scale(1.2)' : 'scale(1)',
        }}
      />
    </div>
  );
};

export default ParallaxImage;


