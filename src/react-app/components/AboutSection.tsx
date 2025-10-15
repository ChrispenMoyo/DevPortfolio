import { motion } from 'framer-motion';
import { useTheme } from '@/react-app/contexts/ThemeContext';
import { useIntersectionObserver } from '@/react-app/hooks/useIntersectionObserver';

export default function AboutSection() {
  const { isDark } = useTheme();
  const { ref, hasIntersected } = useIntersectionObserver();

  return (
    <section id="about" className={`py-20 ${isDark ? 'bg-gray-900/50' : 'bg-gray-50/50'}`} ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className={`text-4xl md:text-5xl font-bold text-center mb-16 font-space-grotesk ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, y: 30 }}
            animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            About Me
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative">
                <div className={`absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-3xl`} />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400"
                  alt="Profile"
                  className="relative z-10 w-full max-w-sm mx-auto rounded-2xl shadow-2xl"
                />
              </div>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className={`text-lg leading-relaxed space-y-4 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                <p>
                  I'm a passionate frontend developer with over 5 years of experience 
                  crafting digital solutions that combine functionality with beautiful design. 
                  My journey began with curiosity about how websites work, and it has evolved 
                  into a deep love for creating seamless user experiences.
                </p>
                
                <p>
                  I specialize in React, TypeScript, and modern CSS frameworks, always 
                  staying up-to-date with the latest technologies and best practices. 
                  When I'm not coding, you'll find me exploring new design trends, 
                  contributing to open-source projects, or mentoring aspiring developers.
                </p>
                
                <p>
                  My goal is to bridge the gap between design and development, 
                  creating products that not only look great but also provide 
                  exceptional user experiences and perform flawlessly across all devices.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-6">
                {['Problem Solving', 'Creative Thinking', 'Team Collaboration', 'Continuous Learning'].map((trait, index) => (
                  <motion.span
                    key={trait}
                    className={`px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border ${
                      isDark
                        ? 'bg-gray-800/50 border-gray-700 text-purple-400'
                        : 'bg-white/50 border-gray-200 text-purple-600'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={hasIntersected ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
