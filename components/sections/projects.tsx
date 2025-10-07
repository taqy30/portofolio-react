'use client';

import { useState, memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

const projects = [
  {
    title: 'Kenangan Taqy ☕',
    desc: 'Premium coffee shop website with elegant and modern design. Features curated coffee menu, complete information, and smooth interface for a memorable user experience.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    emoji: '☕',
    image: '/projectsimg/CoffeShop.png',
    link: 'https://taqy30.github.io/kenangantaqy/'
  },
  {
    title: 'QR Code Generator 📱',
    desc: 'Easy and free QR Code generator app. Input URL or text to create QR Codes instantly with clean and user-friendly design. One-click download!',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'QR API'],
    emoji: '📱',
    image: '/projectsimg/QRCode.png',
    link: 'https://taqy30.github.io/QRCode/'
  },
  {
    title: 'WebCraft Studio 🚀',
    desc: 'Company profile website for digital agency offering web development, e-commerce, mobile app, and UI/UX design services. Features professional design with portfolio showcase, pricing plans, and contact form.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    emoji: '🚀',
    image: '/projectsimg/WebCraft.png',
    link: 'https://taqy30.github.io/WebCraftStudio/'
  },
  {
    title: 'Instagram Profile Clone 📸',
    desc: 'Instagram profile page clone with authentic design and interactive features. Includes profile info, stories highlights, post grid, reels tab, and edit profile modal. Fully responsive and interactive!',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'UI Clone'],
    emoji: '📸',
    image: '/projectsimg/InstaProfile.png',
    link: 'https://taqy30.github.io/InstaProfile/'
  },
  {
    title: 'Interactive Flower 🌸',
    desc: 'Interactive digital flower bouquet with beautiful and romantic animations. Click to see the surprise! Perfect for expressing feelings in a creative and memorable way.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Animation'],
    emoji: '🌸',
    image: '/projectsimg/Flower.png',
    link: 'https://taqy30.github.io/Flower/'
  },
  {
    title: 'Interactive Snake 🐍',
    desc: 'Unique and interactive snake game that follows cursor/touch movements! Features customizable settings for length, speed, and mode. Perfect showcase of creative coding skills with interactive animations.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
    emoji: '🐍',
    image: '/projectsimg/InteractiveSnake.png',
    link: 'https://taqy30.github.io/InteractiveSnake/'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  const toggleShowAll = useCallback(() => {
    setShowAll(prev => !prev);
  }, []);

  return (
    <motion.section
      id="projects"
      className="w-full py-16 md:py-24 mb-16 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm"
          >
            <span className="text-primary font-semibold text-sm">💼 Portfolio</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Some of my recent works and achievements 🎨
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={index}
                layout
                className="relative group"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              {/* Main card */}
              <div className="relative bg-card/70 backdrop-blur-sm rounded-3xl overflow-hidden border border-border/50 flex flex-col h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-2xl">
                {/* Image preview with gradient overlay */}
                <div className="h-48 bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 flex items-center justify-center relative overflow-hidden border-b border-border/50">
                  {project.image ? (
                    <>
                      {/* Project screenshot */}
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {/* Icon overlay on hover */}
                      <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                          <span className="text-3xl">{project.emoji}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                      
                      {/* Animated gradient orbs */}
                      <div className="absolute top-4 left-4 w-20 h-20 bg-primary/30 rounded-full blur-2xl animate-pulse"></div>
                      <div className="absolute bottom-4 right-4 w-24 h-24 bg-accent/30 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
                      
                      <div className="relative z-10 text-center">
                        <div className="w-16 h-16 mx-auto mb-2 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                          <span className="text-3xl">{project.emoji}</span>
                        </div>
                        <span className="text-muted-foreground text-sm font-semibold">Project Preview</span>
                      </div>
                      
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-black mb-3 text-foreground group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-5 flex-grow text-sm md:text-base leading-relaxed">
                    {project.desc}
                  </p>
                  
                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techs.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-gradient-to-r from-primary/10 to-accent/10 text-primary text-xs font-bold rounded-full border border-primary/20 hover:border-primary/40 hover:scale-105 transition-all duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto w-full">
                      <Button 
                        variant="outline" 
                        className="w-full group/button bg-gradient-to-r from-primary/5 to-accent/5 border-2 hover:border-primary hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                      >
                        <span className="font-bold">View Project</span>
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-2" />
                      </Button>
                    </a>
                  ) : (
                    <Button 
                      variant="outline" 
                      className="mt-auto w-full group/button bg-gradient-to-r from-primary/5 to-accent/5 border-2 hover:border-primary hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                    >
                      <span className="font-bold">View Project</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-2" />
                    </Button>
                  )}
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Toggle all projects button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
            <Button 
            size="lg"
            onClick={toggleShowAll}
            className="bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 group"
          >
            <span className="font-bold">
              {showAll ? 'Show Less' : 'View All Projects'}
            </span>
            {showAll ? (
              <ChevronUp className="ml-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
            ) : (
              <ChevronDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
            )}
          </Button>
          
          {/* Project count indicator */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-sm text-muted-foreground mt-4"
          >
            Menampilkan {displayedProjects.length} dari {projects.length} proyek
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default memo(Projects);