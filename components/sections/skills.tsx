'use client';

import { memo } from 'react';
import { Code, Type, Braces, ArrowRight, Wind, Server, Codepen, Palette, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import ParallaxWrapper from '@/components/ParallaxWrapper';

const skills = [
  { name: 'React', icon: <Code size={32} />, color: 'text-blue-500' },
  { name: 'TypeScript', icon: <Type size={32} />, color: 'text-blue-700' },
  { name: 'JavaScript', icon: <Braces size={32} />, color: 'text-yellow-500' },
  { name: 'Next.js', icon: <ArrowRight size={32} />, color: 'text-foreground' },
  { name: 'Tailwind CSS', icon: <Wind size={32} />, color: 'text-teal-500' },
  { name: 'Bootstrap', icon: <Palette size={32} />, color: 'text-purple-500' }, // Added Bootstrap
  { name: 'HTML5', icon: <Codepen size={32} />, color: 'text-orange-500' },
  { name: 'CSS3', icon: <Palette size={32} />, color: 'text-indigo-500' },
  { name: 'PHP', icon: <Server size={32} />, color: 'text-indigo-600' }, // Added PHP
  { name: 'Node.js', icon: <Server size={32} />, color: 'text-green-500' },
  { name: 'C++', icon: <Code size={32} />, color: 'text-blue-800' }, // Added C++
  { name: 'C#', icon: <Code size={32} />, color: 'text-purple-700' }, // Added C#
  { name: 'AI', icon: <Cpu size={32} />, color: 'text-green-400' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Skills() {
  return (
    <motion.section
      id="skills"
      className="w-full py-20 md:py-28 lg:py-32 mb-20 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Decorative background with subtle parallax */}
      <ParallaxWrapper speed={0.25} direction="up">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]"></div>
      </ParallaxWrapper>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <ParallaxWrapper speed={0.25} direction="up">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6 px-6 py-2.5 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-md shadow-lg"
            >
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-accent font-semibold text-sm tracking-wide">My Skills</span>
            </motion.div>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.28} direction="up">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 gradient-text leading-tight">
              Tech Stack
            </h2>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.3} direction="up">
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
              Technologies that power exceptional digital experiences 💡
            </p>
          </ParallaxWrapper>
        </div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
        >
          {skills.map((skill, index) => (
            <ParallaxWrapper key={`wrapper-${index}`} speed={0.25} direction="up">
              <motion.div
                key={index}
                className="relative group"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.4 }}
              >
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              {/* Main card */}
              <div className="relative bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md p-5 md:p-6 rounded-3xl border border-border/50 flex flex-col items-center justify-center text-center transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-2xl group-hover:shadow-primary/20 h-full min-h-[140px] sm:min-h-[160px]">
                {/* Icon container with gradient background */}
                <div className="mb-4 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-500 flex items-center justify-center">
                  <div className={`${skill.color} transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12`}>
                    {skill.icon}
                  </div>
                </div>
                
                {/* Skill name */}
                <span className="text-sm md:text-base font-black text-foreground group-hover:text-primary transition-colors duration-500">
                  {skill.name}
                </span>
                
                {/* Animated progress bar */}
                <div className="mt-3 w-full h-1 bg-border/30 rounded-full overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-[shimmer_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-10 h-10 bg-gradient-to-br from-primary/30 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            </ParallaxWrapper>
          ))}
        </motion.div>
        
        {/* Bottom CTA */}
        <ParallaxWrapper speed={0.3} direction="up">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16 md:mt-20"
          >
            <p className="text-muted-foreground text-lg md:text-xl mb-6 leading-relaxed">
              Dan masih terus belajar teknologi baru! 🚀
            </p>
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 backdrop-blur-md shadow-xl">
              <span className="text-base font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Always Learning</span>
              <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse"></div>
            </div>
          </motion.div>
        </ParallaxWrapper>
      </div>
    </motion.section>
  );
}

export default memo(Skills);
