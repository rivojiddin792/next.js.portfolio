import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  {
    name: 'React',
    level: 95,
    icon: '⚛️',
    description: 'Building dynamic UIs',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    name: 'JavaScript',
    level: 90,
    icon: '⚡',
    description: 'Modern ES6+ expertise',
    gradient: 'from-yellow-500 to-orange-600',
  },
  {
    name: 'TypeScript',
    level: 88,
    icon: '📘',
    description: 'Type-safe development',
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    name: 'CSS/Tailwind',
    level: 92,
    icon: '🎨',
    description: 'Pixel-perfect styling',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    name: 'UI/UX Design',
    level: 88,
    icon: '✨',
    description: 'User-centric approach',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    name: 'Node.js',
    level: 82,
    icon: '🟢',
    description: 'Backend integration',
    gradient: 'from-green-600 to-emerald-700',
  },
];

const techStack = [
  'Next.js',
  'Git',
  'Figma',
  'Responsive Design',
  'Framer Motion',
  'REST APIs',
  'Performance',
  'Accessibility',
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="relative py-40 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-foreground">Technical</span>{' '}
            <span className="text-[#ED7D31] glow-text">Arsenal</span>
          </h2>
          <p className="text-muted-foreground text-xl font-light">Tools and technologies I master</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-8 hover:bg-[#ED7D31]/5 transition-all duration-500 group relative overflow-hidden shadow-xl"
            >
              {/* Animated gradient background on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
                className={`absolute inset-0 bg-gradient-to-br ${skill.gradient} transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl"
                  >
                    {skill.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-1">{skill.name}</h3>
                    <p className="text-sm text-muted-foreground font-light">{skill.description}</p>
                  </div>
                  <span className="text-[#ED7D31] font-black text-2xl glow-text">
                    {skill.level}%
                  </span>
                </div>

                <div className="relative h-3 bg-black/30 rounded-full overflow-hidden backdrop-blur-sm">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.5, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                    className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.gradient} rounded-full shadow-lg`}
                    style={{
                      boxShadow: '0 0 20px rgba(134, 0, 32, 0.6)',
                    }}
                  >
                    <motion.div
                      animate={{
                        x: [0, 100, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      style={{ width: '50%' }}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-muted-foreground mb-8">Also experienced with</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                whileHover={{ scale: 1.1, y: -4 }}
                className="px-6 py-3 glass rounded-xl text-muted-foreground font-medium hover:text-[#ED7D31] hover:border-[#ED7D31]/40 transition-all duration-300 cursor-default backdrop-blur-xl shadow-lg"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Gradient orb */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-to-l from-[#ED7D31] to-purple-600 rounded-full blur-[160px] pointer-events-none"
      />
    </section>
  );
}
