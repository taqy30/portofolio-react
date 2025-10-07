
'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/LoadingScreen';

// Static imports for above-the-fold content
import Navbar from '@/components/navbar';
import Hero from '@/components/sections/hero';
import SmoothScroll from '@/components/SmoothScroll';

// Dynamic imports for below-the-fold content with loading states
const About = dynamic(() => import('@/components/sections/about'), {
  loading: () => <div className="min-h-screen" />,
});
const Skills = dynamic(() => import('@/components/sections/skills'), {
  loading: () => <div className="min-h-screen" />,
});
const Projects = dynamic(() => import('@/components/sections/projects'), {
  loading: () => <div className="min-h-screen" />,
});
const Contact = dynamic(() => import('@/components/sections/contact'), {
  loading: () => <div className="min-h-screen" />,
});
const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <div className="min-h-[200px]" />,
});
const ScrollToTop = dynamic(() => import('@/components/ScrollToTop'), {
  ssr: false,
});


export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); // 3 seconds loading

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <div className="relative font-sans min-h-screen text-foreground overflow-hidden">
        <SmoothScroll />
        <Navbar />
        <main className="flex flex-col items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24 md:pt-32 relative">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}
