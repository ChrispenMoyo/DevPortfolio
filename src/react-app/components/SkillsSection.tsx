import { motion } from 'framer-motion';
import { useTheme } from '@/react-app/contexts/ThemeContext';
import { useIntersectionObserver } from '@/react-app/hooks/useIntersectionObserver';

const skills = [
  { name: 'React', icon: '⚛️', level: 95 },
  { name: 'TypeScript', icon: '🔷', level: 90 },
  { name: 'JavaScript', icon: '🟨', level: 95 },
  { name: 'Next.js', icon: '▲', level: 85 },
  { name: 'Node.js', icon: '🟢', level: 80 },
  { name: 'HTML/CSS', icon: '🎨', level: 98 },
  { name: 'Tailwind CSS', icon: '🌊', level: 92 },
  { name: 'Figma', icon: '🎯', level: 88 },
  { name: 'Git/GitHub', icon: '🐙', level: 90 },
  { name: 'Firebase', icon: '🔥', level: 85 },
  { name: 'MongoDB', icon: '🍃', level: 78 },
  { name: 'GraphQL', icon: '🔺', level: 82 },
];

const categories = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Next.js']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'MongoDB', 'GraphQL', 'Firebase']
  },
  {
    title: 'Tools & Design',
    skills: ['Git/GitHub', 'Figma']
  }
];

export default function SkillsSection() {
  const { isDark } = useTheme();
  const { ref, hasIntersected } = useIntersectionObserver();

  return (
    <section id="skills" className="py-20" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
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
            Skills & Technologies
          </motion.h2>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className={`p-6 rounded-2xl backdrop-blur-sm border ${
                  isDark 
                    ? 'bg-gray-800/30 border-gray-700/50' 
                    : 'bg-white/50 border-gray-200/50'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + categoryIndex * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <h3 className={`text-xl font-semibold mb-4 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skillName) => {
                    const skill = skills.find(s => s.name === skillName);
                    return skill ? (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                          isDark
                            ? 'bg-gray-700/50 text-gray-300'
                            : 'bg-gray-100/50 text-gray-700'
                        }`}
                      >
                        <span className="text-base">{skill.icon}</span>
                        {skill.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skill Bars */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="space-y-2"
                initial={{ opacity: 0, x: -30 }}
                animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.05 }}
              >
                <div className="flex justify-between items-center">
                  <span className={`font-medium flex items-center gap-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    <span className="text-lg">{skill.icon}</span>
                    {skill.name}
                  </span>
                  <span className={`text-sm ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {skill.level}%
                  </span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${
                  isDark ? 'bg-gray-700' : 'bg-gray-200'
                }`}>
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={hasIntersected ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.8 + index * 0.05, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
