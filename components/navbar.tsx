
'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      setActiveSection(href);
    }
    if (isOpen) {
      toggleMenu();
    }
  };

  useEffect(() => {
    const handleScrollEvent = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScrollEvent);
    return () => {
      window.removeEventListener('scroll', handleScrollEvent);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Adjust this to control when a section becomes active
        threshold: 0,
      }
    );

    navItems.forEach((item) => {
      const id = item.href.substring(1);
      const section = document.getElementById(id);
      if (section) {
        sectionRefs.current[id] = section;
        observer.observe(section);
      }
    });

    return () => {
      navItems.forEach((item) => {
        const id = item.href.substring(1);
        const section = sectionRefs.current[id];
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, [pathname]);

  const menuVariants = {
    hidden: { opacity: 0, y: '-100%' },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 300, damping: 30, staggerChildren: 0.05 },
    },
    exit: { opacity: 0, y: '-100%', transition: { duration: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className={`container mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled 
            ? 'py-3 px-6 bg-card/70 shadow-xl shadow-primary/10' 
            : 'py-4 px-6 bg-card/50'
        } backdrop-blur-xl border border-border/50 rounded-2xl relative overflow-hidden`}
      >
        {/* Decorative gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 -z-10"></div>
        
        {/* Logo */}
        <motion.a 
          href="#home" 
          onClick={(e) => handleScroll(e, '#home')} 
          className="relative group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={`font-black gradient-text tracking-tight transition-all duration-300 ${scrolled ? 'text-xl' : 'text-2xl'}`}>
            Taqy<span className="text-accent">NA</span>
          </span>
          <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1 bg-background/50 border border-border/50 rounded-full px-2 py-1.5 backdrop-blur-sm">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className={`relative px-5 py-2 rounded-full font-bold text-sm transition-colors duration-300 cursor-pointer ${
                activeSection === item.href 
                  ? 'text-primary' 
                  : 'text-foreground/70 hover:text-primary'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.name}
              {activeSection === item.href && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full -z-10 border border-primary/20"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button 
          onClick={toggleMenu} 
          className="md:hidden p-2 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border/50 text-foreground hover:border-primary/50 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="md:hidden mt-4 mx-4 bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {navItems.map((item, index) => (
                <motion.div key={item.name} variants={itemVariants} className="w-full">
                  <a
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    className={`block w-full px-5 py-3.5 rounded-xl text-base font-bold transition-all duration-300 ${
                      activeSection === item.href 
                        ? 'text-primary bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20' 
                        : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{item.name}</span>
                      {activeSection === item.href && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                      )}
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
