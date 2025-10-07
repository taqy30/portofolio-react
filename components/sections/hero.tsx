
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ParallaxWrapper from '@/components/ParallaxWrapper';
import ParallaxBackground from '@/components/ParallaxBackground';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Taqy Nabil Adriano';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Typing animation effect
  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    let typingTimeout: NodeJS.Timeout;

    const typeText = () => {
      if (!isDeleting) {
        // Typing forward
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.substring(0, currentIndex));
          currentIndex++;
          typingTimeout = setTimeout(typeText, 100);
        } else {
          // Pause at the end before deleting
          typingTimeout = setTimeout(() => {
            isDeleting = true;
            typeText();
          }, 2000);
        }
      } else {
        // Deleting backward
        if (currentIndex > 0) {
          currentIndex--;
          setDisplayText(fullText.substring(0, currentIndex));
          typingTimeout = setTimeout(typeText, 50);
        } else {
          // Start typing again
          isDeleting = false;
          typingTimeout = setTimeout(typeText, 500);
        }
      }
    };

    typingTimeout = setTimeout(typeText, 500);

    return () => clearTimeout(typingTimeout);
  }, []);

  return (
    <motion.section
      id="home"
      className="w-full min-h-[100dvh] flex items-center justify-center relative mb-16 sm:mb-20 md:mb-24 lg:mb-32 py-12 sm:py-16 md:py-20 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Parallax Background */}
      <ParallaxBackground />
      
      {/* Decorative grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 px-4 sm:px-6 md:px-8 lg:px-12 max-w-5xl mx-auto w-full text-center">
        <div className="flex flex-col items-center w-full max-w-full space-y-6 sm:space-y-8">
          <ParallaxWrapper speed={0.3} direction="up">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-5 sm:px-6 md:px-7 py-2 sm:py-2.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md shadow-lg shadow-primary/5"
            >
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-primary font-semibold text-xs sm:text-sm tracking-wide">Available for work</span>
            </motion.div>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.4} direction="up">
            <motion.h1
              variants={itemVariants}
              className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] w-full mb-4 sm:mb-6"
            >
              <span className="gradient-text inline-block">{displayText}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-primary inline-block ml-1"
              >
                |
              </motion.span>
            </motion.h1>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.35} direction="up">
            <motion.div
              variants={itemVariants}
              className="mb-2 sm:mb-4"
            >
              <div className="inline-flex items-center gap-2.5 sm:gap-3 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 backdrop-blur-md shadow-xl shadow-primary/5">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-primary rounded-full animate-pulse flex-shrink-0"></div>
                <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Frontend Developer
                </span>
              </div>
            </motion.div>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.38} direction="up">
            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed mb-8 sm:mb-10 px-4 sm:px-0"
            >
              Crafting exceptional web experiences with <span className="text-primary font-semibold">modern technologies</span> and <span className="text-accent font-semibold">creative solutions</span> ✨
            </motion.p>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.32} direction="up">
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <Button asChild size="lg" className="group bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 text-base font-semibold px-8 h-12 sm:h-14">
                <a href="#projects" className="flex items-center justify-center">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105 text-base font-semibold px-8 h-12 sm:h-14 backdrop-blur-sm">
                <a href="#contact" className="flex items-center justify-center">Let&apos;s Talk</a>
              </Button>
            </motion.div>
          </ParallaxWrapper>
          
          {/* Stats badges with subtle parallax */}
          <ParallaxWrapper speed={0.28} direction="up">
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-6 sm:gap-8 mt-8 sm:mt-12 justify-center"
            >
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-card/50 backdrop-blur-md border border-border/50 shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="font-black text-primary text-lg">5+</span>
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Projects</p>
                  <p className="text-sm font-bold">Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-card/50 backdrop-blur-md border border-border/50 shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <span className="font-black text-accent text-lg">3+</span>
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Years</p>
                  <p className="text-sm font-bold">Experience</p>
                </div>
              </div>
            </motion.div>
          </ParallaxWrapper>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
