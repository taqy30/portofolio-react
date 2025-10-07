
import { memo } from 'react';
import { motion } from 'framer-motion';
import ParallaxWrapper from '@/components/ParallaxWrapper';

function About() {
  return (
    <motion.section
      id="about"
      className="w-full py-20 md:py-28 lg:py-32 mb-20 relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      {/* Decorative background with subtle parallax */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-accent/5 to-background pointer-events-none overflow-hidden">
        <ParallaxWrapper speed={0.3} direction="down">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>
        </ParallaxWrapper>
        <ParallaxWrapper speed={0.25} direction="up">
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]"></div>
        </ParallaxWrapper>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <ParallaxWrapper speed={0.25} direction="up">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6 px-6 py-2.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md shadow-lg"
            >
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-primary font-semibold text-sm tracking-wide">About Me</span>
            </motion.div>
          </ParallaxWrapper>

          <ParallaxWrapper speed={0.28} direction="up">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 gradient-text leading-tight">
              Get To Know Me
            </h2>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.3} direction="up">
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
              Passionate developer crafting digital experiences with modern technologies 🚀
            </p>
          </ParallaxWrapper>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 md:gap-16 lg:gap-20 max-w-7xl mx-auto">
          <ParallaxWrapper speed={0.3} direction="up">
            <motion.div
              className="flex justify-center lg:justify-start"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative group w-full max-w-md lg:max-w-lg">
                {/* Glowing ring */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>

                {/* Main image container */}
                <div className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] mx-auto rounded-3xl overflow-hidden border-4 border-background shadow-2xl shadow-primary/20 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-primary/30">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2xBddAn1nxEbQdGgHFuO6Rl6OqramVsnYh-89aj8QG9CRb4DUf59WQjb5H19GcH9Idk4_gZ3QI_-FhpwRa4apYlg_QSdxIX6azooVf8eitA"
                    alt="Taqy Nabil Adriano"
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-all duration-500 backdrop-blur-sm">
                  <span className="text-3xl">💻</span>
                </div>
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-2xl shadow-xl flex items-center justify-center transform -rotate-12 group-hover:rotate-0 transition-all duration-500 backdrop-blur-sm">
                  <span className="text-3xl">🎨</span>
                </div>
              </div>
            </motion.div>
          </ParallaxWrapper>

          <div className="space-y-6 md:space-y-8">
            <ParallaxWrapper speed={0.32} direction="up">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="group p-6 md:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md border border-border/50 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:scale-[1.02]"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    💻
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Frontend Developer</h3>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                      Passionate about creating <span className="text-primary font-semibold">beautiful</span>, <span className="text-accent font-semibold">responsive</span>, and user-friendly web applications with expertise in <span className="text-primary font-semibold">React, TypeScript</span>, and modern frameworks.
                    </p>
                  </div>
                </div>
              </motion.div>
            </ParallaxWrapper>

            <ParallaxWrapper speed={0.35} direction="up">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="group p-6 md:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md border border-border/50 hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:scale-[1.02]"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    🎯
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Quality Focused</h3>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                      Strong focus on <span className="text-primary font-semibold">clean code</span>, <span className="text-accent font-semibold">performance</span>, and accessibility to deliver exceptional user experiences across all devices and platforms.
                    </p>
                  </div>
                </div>
              </motion.div>
            </ParallaxWrapper>

            <ParallaxWrapper speed={0.38} direction="up">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="group p-6 md:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-md border border-border/50 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:scale-[1.02]"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    🚀
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Excellence Driven</h3>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                      Combining <span className="text-primary font-semibold">technical excellence</span> with <span className="text-accent font-semibold">creative design</span> to deliver solutions that exceed expectations and drive real results.
                    </p>
                  </div>
                </div>
              </motion.div>
            </ParallaxWrapper>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default memo(About);
