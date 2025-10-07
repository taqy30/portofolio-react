'use client';

import { useState, useEffect, memo, useCallback } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = useCallback(() => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="group relative h-14 w-14 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-accent/50 transition-all duration-300 flex items-center justify-center overflow-hidden"
          >
            {/* Animated ring */}
            <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping"></div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            
            {/* Icon */}
            <ArrowUp className="h-6 w-6 text-white relative z-10 group-hover:animate-bounce-subtle" />
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 rounded-full shimmer"></div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default memo(ScrollToTop);
