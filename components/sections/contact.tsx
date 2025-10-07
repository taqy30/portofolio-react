'use client';

import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Github, Linkedin, Instagram, CheckCircle2 } from 'lucide-react';
import ParallaxWrapper from '@/components/ParallaxWrapper';

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Add Web3Forms access key
    formData.append('access_key', '63880b4a-c6be-437b-b713-64d1054f5c23');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setShowSuccess(true);
        form.reset();
        
        // Auto close popup after 5 seconds
        setTimeout(() => {
          setShowSuccess(false);
        }, 5000);
      } else {
        console.error('Error:', data);
        alert('Terjadi kesalahan. Silakan coba lagi.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <motion.section
      id="contact"
      className="w-full py-16 md:py-24 mb-16 relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      {/* Decorative background with parallax */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-primary/5 to-background"></div>
      <ParallaxWrapper speed={0.6} direction="up">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl"></div>
      </ParallaxWrapper>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4 px-6 py-2 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm"
          >
            <span className="text-accent font-semibold text-sm">📬 Contact</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 gradient-text">
            Let&apos;s Collaborate!
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Have an interesting project? Let&apos;s chat and create something amazing! 🚀
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
            {/* Contact Info */}
            <ParallaxWrapper speed={0.4} direction="up">
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
              <div className="p-6 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50">
                <h3 className="text-2xl md:text-3xl font-black gradient-text mb-4">Let&apos;s Connect! 💬</h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  Interested in collaborating or have a project in mind? Don&apos;t hesitate to reach out—I&apos;d love to hear from you!
                </p>
              </div>

              <div className="space-y-4">
                {/* Email */}
                <motion.div 
                  className="group p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-sm font-semibold mb-1">Email</p>
                      <a href="mailto:taqy.nabil.adriano@gmail.com" className="text-foreground font-bold hover:text-primary transition-colors">
                        taqy.nabil.adriano@gmail.com
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div 
                  className="group p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-sm font-semibold mb-1">Location</p>
                      <p className="text-foreground font-bold">Jakarta, Indonesia 🇮🇩</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Social Links */}
              <div className="p-6 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50">
                <h4 className="text-xl font-black text-foreground mb-4 flex items-center gap-2">
                  Follow Me <span className="text-primary">✨</span>
                </h4>
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: <Github />, href: 'https://github.com/taqy30', label: 'GitHub' },
                    { icon: <Linkedin />, href: 'https://www.linkedin.com/in/taqy-nabil-adriano/', label: 'LinkedIn' },
                    { icon: <Instagram />, href: 'https://www.instagram.com/taqqna_/', label: 'Instagram' },
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {social.icon}
                      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                        {social.label}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
              </motion.div>
            </ParallaxWrapper>

            {/* Contact Form */}
            <ParallaxWrapper speed={0.5} direction="up">
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-6 p-8 rounded-3xl bg-card/70 backdrop-blur-md border border-border/50 shadow-2xl relative overflow-hidden"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -z-10"></div>
              
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full p-4 rounded-xl border-2 border-border/50 bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 hover:border-primary/30"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="nama@email.com"
                  required
                  className="w-full p-4 rounded-xl border-2 border-border/50 bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 hover:border-primary/30"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-foreground mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={6}
                  required
                  className="w-full p-4 rounded-xl border-2 border-border/50 bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 resize-none hover:border-primary/30"
                ></textarea>
              </div>
              
              {/* Hidden fields for Web3Forms */}
              <input type="hidden" name="subject" value="New Message from Portfolio Website!" />
              <input type="hidden" name="from_name" value="Portfolio Contact Form" />
              
              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message 🚀'}
              </Button>
              </motion.form>
            </ParallaxWrapper>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSuccess(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-md w-full p-8 rounded-3xl bg-card border-2 border-primary/50 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Decorative elements */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl shadow-primary/50"
                >
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </motion.div>
              </div>

              <div className="mt-8 text-center space-y-4">
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-black gradient-text"
                >
                  Message Sent! 🎉
                </motion.h3>
                
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-muted-foreground leading-relaxed"
                >
                  Thank you for reaching out! I&apos;ve received your message and will get back to you soon. 
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4"
                >
                  <Button
                    onClick={() => setShowSuccess(false)}
                    className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 font-bold"
                  >
                    Close
                  </Button>
                </motion.div>

                {/* Confetti effect */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: -20, opacity: 1 }}
                      animate={{ 
                        y: 400, 
                        opacity: 0,
                        rotate: Math.random() * 360,
                        x: Math.random() * 200 - 100
                      }}
                      transition={{ 
                        delay: i * 0.1,
                        duration: 2,
                        ease: "easeOut"
                      }}
                      className="absolute"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: '10%'
                      }}
                    >
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: i % 2 === 0 ? 'oklch(0.65 0.25 230)' : 'oklch(0.7 0.22 195)'
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export default memo(Contact);