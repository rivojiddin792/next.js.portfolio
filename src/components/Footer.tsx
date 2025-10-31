import { Heart, Code2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-[#ED7D31]/20 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 text-gray-400"
          >
            <div className="p-3 bg-gradient-to-br from-[#ED7D31] to-purple-600 rounded-xl">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-white">Rivojiddin Komiljanov</p>
              <p className="text-sm">Frontend Developer</p>
            </div>
          </motion.div>

          <div className="flex items-center gap-3 text-gray-400">
            <span className="font-light">Crafted with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-5 h-5 text-[#ED7D31] fill-[#ED7D31]" />
            </motion.div>
            <span className="font-light">and</span>
            <Sparkles className="w-5 h-5 text-[#ED7D31]" />
            <span className="font-light">in Istanbul, Turkey</span>
          </div>

          <div className="text-gray-500 font-medium">
            © 2025 All rights reserved
          </div>
        </div>

        <div className="text-center pt-8 border-t border-[#ED7D31]/10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gray-400 italic text-lg font-light mb-2"
          >
            "Every pixel tells a story, every interaction creates an experience"
          </motion.p>
          <p className="text-[#ED7D31] font-semibold">Building the future, one line of code at a time.</p>
        </div>
      </div>

      {/* Subtle gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ED7D31] to-transparent opacity-50" />
    </footer>
  );
}
