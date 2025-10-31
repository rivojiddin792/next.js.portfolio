import { motion } from 'framer-motion';
import { Code2, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const skills = ['React', 'JavaScript', 'Design', 'TypeScript', 'UI/UX'];

export function Hero() {
  const [currentSkill, setCurrentSkill] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const skill = skills[currentSkill];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < skill.length) {
          setDisplayText(skill.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentSkill((prev) => (prev + 1) % skills.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentSkill]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-32">
      {/* Animated gradient orbs with parallax */}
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
        className="absolute top-20 left-10 w-[500px] h-[500px] bg-[#ED7D31] rounded-full blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-gradient-to-br from-[#ED7D31] via-purple-900 to-[#ED7D31] rounded-full blur-[180px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-none">
            <motion.span
              className="block text-foreground"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Rivojiddin
            </motion.span>
            <motion.span
              className="block glow-text text-[#ED7D31] bg-clip-text"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Komiljanov
            </motion.span>
          </h1>
          
          {/* Role badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-[#ED7D31]/30 mb-4"
          >
            <Code2 className="w-5 h-5 text-[#ED7D31]" />
            <span className="text-muted-foreground font-medium">Frontend Developer & UI Designer</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-12"
        >
          <p className="text-xl md:text-3xl text-muted-foreground max-w-4xl mx-auto font-light">
            Young Frontend Developer crafting beautiful web experiences with{' '}
            <span className="inline-block min-w-[180px] text-left">
              <span className="text-[#ED7D31] font-semibold glow-text">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-0.5 h-7 bg-[#ED7D31] ml-1 align-middle"
                />
              </span>
            </span>
          </p>
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex gap-8 justify-center items-center mb-10 flex-wrap"
        >
          <div className="text-center">
            <div className="text-3xl font-black text-[#ED7D31] glow-text">15+</div>
            <div className="text-sm text-muted-foreground">Projects</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div className="text-center">
            <div className="text-3xl font-black text-[#ED7D31] glow-text">3+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div className="text-center">
            <div className="text-3xl font-black text-[#ED7D31] glow-text">10+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex gap-6 justify-center items-center flex-wrap"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-[#ED7D31] hover:bg-[#F39C5A] text-white rounded-2xl transition-all duration-300 glow flex items-center gap-3 group shadow-2xl"
          >
            <Code2 className="w-6 h-6" />
            <span className="font-semibold">Let's Build Together</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.div>
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 glass hover:bg-[#ED7D31]/10 text-foreground rounded-2xl transition-all duration-300 flex items-center gap-3 backdrop-blur-xl"
          >
            <span className="font-semibold">View Projects</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-3 text-muted-foreground"
          >
            <span className="text-sm font-medium tracking-wider uppercase">Scroll to explore</span>
            <div className="p-2 glass rounded-full">
              <ChevronDown className="w-6 h-6 text-[#ED7D31]" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
