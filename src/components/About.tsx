"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Sparkles, Rocket, Target, Zap } from "lucide-react";


export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const values = [
    { icon: Rocket, label: 'Innovation', color: 'from-[#ED7D31] to-[#F9BA7F]' },
    { icon: Target, label: 'Precision', color: 'from-[#F9BA7F] to-purple-600' },
    { icon: Zap, label: 'Speed', color: 'from-purple-600 to-[#ED7D31]' },
  ];

  return (
    <section id="about" className="relative py-40 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#ED7D31]" />
            <span className="text-sm text-[#F39C5A] font-medium tracking-wide">About Me</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="text-foreground">Turning Ideas into</span>
            <br />
            <span className="text-[#ED7D31] glow-text">Interactive Reality</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="glass rounded-2xl p-8 hover:bg-[#ED7D31]/5 transition-all duration-500 h-full flex flex-col items-center justify-center text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`p-6 rounded-2xl bg-gradient-to-br ${value.color} mb-4 shadow-2xl`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground">{value.label}</h3>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#ED7D31] to-purple-600 rounded-full blur-[120px] pointer-events-none"
          />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="w-6 h-6 text-[#ED7D31]" />
              <span className="text-muted-foreground font-medium">Based in Namangan, Uzbekistan 🇺🇿</span>
            </div>

            <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-light">
              I'm a <span className="text-[#ED7D31] font-semibold">junior frontend developer</span> passionate about 
              turning creative ideas into clean, responsive, and user-friendly web experiences. I enjoy working with 
              modern web technologies and focusing on both functionality and design to deliver seamless digital products.
            </p>

            <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-10 font-light">
              Every project I build reflects my <span className="text-[#ED7D31] font-semibold">attention to detail, 
              curiosity, and drive to grow</span> as a developer. I aim to craft elegant, efficient, and meaningful 
              websites that connect people with technology in a simple and beautiful way.
            </p>

            <div className="flex flex-wrap gap-3">
              {['React Enthusiast', 'UI/UX Focused', 'Detail Oriented', 'Fast Learner', 'Problem Solver'].map((trait, index) => (
                <motion.span
                  key={trait}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#ED7D31]/20 to-purple-900/20 border border-[#ED7D31]/30 rounded-full text-[#F39C5A] font-medium backdrop-blur-sm cursor-default shadow-lg"
                >
                  {trait}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Parallax gradient orb */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#ED7D31] rounded-full blur-[150px] pointer-events-none"
      />
    </section>
  );
}
