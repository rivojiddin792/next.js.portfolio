import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

const allProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce solution with seamless user experience, built with React and advanced state management.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    gradient: 'from-[#ED7D31] to-orange-600',
    category: 'Web App',
  },
  {
    title: 'Portfolio Dashboard',
    description: 'Interactive dashboard for tracking projects and analytics with real-time data visualization.',
    tags: ['React', 'Charts', 'API Integration'],
    gradient: 'from-[#ED7D31] to-pink-600',
    category: 'Web App',
  },
  {
    title: 'Animated Landing Page',
    description: 'Stunning landing page with parallax scrolling and kinetic typography effects.',
    tags: ['React', 'Framer Motion', 'UI/UX'],
    gradient: 'from-[#ED7D31] to-purple-600',
    category: 'UI Experiment',
  },
  {
    title: 'Design System',
    description: 'Comprehensive component library with documentation, built for scalability and reusability.',
    tags: ['React', 'Storybook', 'Design'],
    gradient: 'from-purple-600 to-[#ED7D31]',
    category: 'Web App',
  },
  {
    title: '3D Portfolio Showcase',
    description: 'Interactive 3D portfolio experience with Three.js and React Three Fiber.',
    tags: ['React', 'Three.js', '3D'],
    gradient: 'from-cyan-600 to-[#ED7D31]',
    category: 'UI Experiment',
  },
  {
    title: 'Social Media App',
    description: 'Engaging social platform with infinite scroll, real-time updates, and responsive design.',
    tags: ['React', 'Animations', 'UI/UX'],
    gradient: 'from-pink-600 to-[#ED7D31]',
    category: 'Web App',
  },
];

const categories = ['All', 'Web App', 'UI Experiment'];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = selectedCategory === 'All' 
    ? allProjects 
    : allProjects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-40 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8">
            <Sparkles className="w-4 h-4 text-[#ED7D31]" />
            <span className="text-sm text-[#F39C5A] font-medium tracking-wide">Featured Work</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-foreground">Selected</span>{' '}
            <span className="text-[#ED7D31] glow-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-xl font-light mb-12">Bringing ideas to life, one project at a time</p>

          {/* Category Filter */}
          <div className="flex gap-3 justify-center flex-wrap">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#ED7D31] text-white glow'
                    : 'glass text-muted-foreground hover:text-foreground'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group relative glass rounded-2xl p-8 hover:bg-[#ED7D31]/5 transition-all duration-500 overflow-hidden cursor-pointer shadow-xl"
              >
                {/* Animated gradient background */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={hoveredProject === index ? { opacity: 0.15, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-[#ED7D31] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={hoveredProject === index ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                      transition={{ duration: 0.3 }}
                      className="flex gap-2"
                    >
                      <button className="p-2 glass rounded-lg hover:bg-[#ED7D31]/30 transition-colors backdrop-blur-xl">
                        <Github className="w-5 h-5 text-muted-foreground hover:text-[#ED7D31] transition-colors" />
                      </button>
                      <button className="p-2 glass rounded-lg hover:bg-[#ED7D31]/30 transition-colors backdrop-blur-xl">
                        <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-[#ED7D31] transition-colors" />
                      </button>
                    </motion.div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed font-light">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 bg-[#ED7D31]/10 border border-[#ED7D31]/30 rounded-full text-[#F39C5A] text-sm font-medium backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover effect border */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={hoveredProject === index ? { opacity: 1 } : { opacity: 0 }}
                  className="absolute inset-0 border-2 border-[#ED7D31]/50 rounded-2xl transition-opacity duration-300 pointer-events-none"
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 glass hover:bg-[#ED7D31]/10 text-foreground rounded-xl transition-all duration-300 backdrop-blur-xl font-semibold shadow-lg"
          >
            <Github className="w-6 h-6" />
            <span>View All on GitHub</span>
            <ExternalLink className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>

      {/* Gradient orb */}
      <motion.div
        animate={{
          x: [-50, 50, -50],
          y: [0, -30, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gradient-to-r from-[#ED7D31] via-purple-600 to-[#ED7D31] rounded-full blur-[160px] pointer-events-none"
      />
    </section>
  );
}
