"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

export function Contact() {
  const ref = useRef(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: '', email: '', message: '' });
  };

  // Animated signature effect
  useState(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = 300;
    canvas.height = 100;
    
    ctx.strokeStyle = '#ED7D31';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Simple signature animation
    let progress = 0;
    const animate = () => {
      if (progress > 1) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      
      // Draw "RK" signature
      const path = [
        [20, 60], [20, 30], [40, 30], [50, 40], [40, 50], [50, 60],
        [70, 60], [70, 30], [90, 50], [70, 70], [90, 60]
      ];
      
      const currentIndex = Math.floor(progress * path.length);
      
      for (let i = 0; i < currentIndex && i < path.length; i++) {
        if (i === 0) {
          ctx.moveTo(path[i][0], path[i][1]);
        } else {
          ctx.lineTo(path[i][0], path[i][1]);
        }
      }
      
      ctx.stroke();
      progress += 0.02;
      requestAnimationFrame(animate);
    };
    
    setTimeout(() => animate(), 500);
  });

  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  ];

  return (
    <section id="contact" className="relative py-40 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-foreground">Let's Create</span>{' '}
            <span className="text-[#ED7D31] glow-text">Something Amazing</span>
          </h2>
          <p className="text-muted-foreground text-xl font-light">Have a project in mind? Let's talk</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass rounded-2xl p-8 backdrop-blur-xl shadow-2xl">
              <h3 className="text-3xl font-bold text-white mb-8">Get in Touch</h3>
              
              <motion.a
                href="mailto:rivojiddin@example.com"
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-4 p-5 glass rounded-xl hover:bg-[#ED7D31]/10 transition-all duration-300 group mb-6"
              >
                <div className="p-4 bg-gradient-to-br from-[#ED7D31] to-purple-600 rounded-xl group-hover:shadow-2xl transition-shadow">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Email</p>
                  <p className="text-white font-semibold">rivojiddin@example.com</p>
                </div>
              </motion.a>

              <div className="pt-6 border-t border-[#ED7D31]/20">
                <p className="text-gray-400 mb-6 font-medium">Connect with me</p>
                <div className="grid grid-cols-4 gap-3">
                  {socialLinks.map(({ icon: Icon, href, label }, index) => (
                    <motion.a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="p-4 glass rounded-xl hover:bg-[#ED7D31]/10 transition-all duration-300 group flex items-center justify-center"
                      aria-label={label}
                    >
                      <Icon className="w-6 h-6 text-gray-400 group-hover:text-[#ED7D31] transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass rounded-2xl p-8 backdrop-blur-xl"
            >
              <p className="text-gray-900 dark:text-gray-300 leading-relaxed text-lg mb-4 font-light">
                "I don't just code websites — I <mark className="bg-[#ED7D31] text-white dark:text-gray-900 px-2 py-1 rounded italic -rotate-1 inline-block">craft experiences</mark> that connect technology with emotion."
              </p>
              <div className="flex items-center gap-4">
                <canvas ref={canvasRef} className="opacity-60" />
                <p className="text-[#ED7D31] font-bold">— Rivojiddin</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6 glow backdrop-blur-xl shadow-2xl">
              <div>
                <label className="block text-foreground mb-3 font-semibold">Name</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="bg-background/50 dark:bg-black/50 border-[#ED7D31]/30 focus:border-[#ED7D31] text-foreground placeholder:text-muted-foreground rounded-xl h-12 font-light backdrop-blur-sm"
                />
              </div>

              <div>
                <label className="block text-foreground mb-3 font-semibold">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
                  className="bg-background/50 dark:bg-black/50 border-[#ED7D31]/30 focus:border-[#ED7D31] text-foreground placeholder:text-muted-foreground rounded-xl h-12 font-light backdrop-blur-sm"
                />
              </div>

              <div>
                <label className="block text-foreground mb-3 font-semibold">Message</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  required
                  rows={6}
                  className="bg-background/50 dark:bg-black/50 border-[#ED7D31]/30 focus:border-[#ED7D31] text-foreground placeholder:text-muted-foreground resize-none rounded-xl font-light backdrop-blur-sm"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-5 bg-gradient-to-r from-[#ED7D31] to-purple-600 hover:from-[#F39C5A] hover:to-purple-700 text-white rounded-xl transition-all duration-300 flex items-center justify-center gap-3 group font-bold shadow-2xl glow"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-t from-[#ED7D31] via-purple-900 to-transparent rounded-full blur-[180px] pointer-events-none"
      />
    </section>
  );
}
