import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, GraduationCap, Briefcase } from 'lucide-react';
import { useTheme } from '@/react-app/contexts/ThemeContext';
import { useIntersectionObserver } from '@/react-app/hooks/useIntersectionObserver';

const experiences = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    type: 'work',
    description: 'Lead a team of 4 developers in building modern web applications using React, TypeScript, and Next.js. Improved application performance by 40% and implemented comprehensive testing strategies.',
    achievements: [
      'Led migration from legacy codebase to modern React architecture',
      'Mentored junior developers and established coding standards',
      'Collaborated with design team to implement pixel-perfect UIs'
    ]
  },
  {
    id: '2',
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    period: '2020 - 2022',
    type: 'work',
    description: 'Developed responsive web applications and collaborated with cross-functional teams to deliver high-quality products. Focused on user experience optimization and performance improvements.',
    achievements: [
      'Built 3 major product features from conception to deployment',
      'Reduced loading times by 60% through code optimization',
      'Implemented comprehensive accessibility standards'
    ]
  },
  {
    id: '3',
    title: 'Junior Web Developer',
    company: 'Digital Agency Pro',
    location: 'New York, NY',
    period: '2019 - 2020',
    type: 'work',
    description: 'Developed custom websites and web applications for various clients. Gained expertise in modern frontend technologies and agile development methodologies.',
    achievements: [
      'Delivered 15+ client projects on time and within budget',
      'Learned React, Vue.js, and modern CSS frameworks',
      'Contributed to open-source projects and internal tools'
    ]
  },
  {
    id: '4',
    title: 'Master of Computer Science',
    company: 'Stanford University',
    location: 'Stanford, CA',
    period: '2017 - 2019',
    type: 'education',
    description: 'Specialized in Human-Computer Interaction and Software Engineering. Completed thesis on "Modern Web Development Practices and User Experience Optimization".',
    achievements: [
      'Graduated Magna Cum Laude with 3.8 GPA',
      'Research published in ACM Digital Library',
      'Teaching Assistant for Web Development courses'
    ]
  },
  {
    id: '5',
    title: 'Bachelor of Computer Science',
    company: 'UC Berkeley',
    location: 'Berkeley, CA',
    period: '2013 - 2017',
    type: 'education',
    description: 'Strong foundation in computer science fundamentals, algorithms, and software development. Active member of the Computer Science Society and hackathon participant.',
    achievements: [
      'Dean\'s List for 6 semesters',
      'Winner of 3 university hackathons',
      'President of the Web Development Club'
    ]
  }
];

export default function ExperienceSection() {
  const { isDark } = useTheme();
  const { ref, hasIntersected } = useIntersectionObserver();

  return (
    <section id="experience" className="py-20" ref={ref}>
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
            Experience & Education
          </motion.h2>

          <div className="relative">
            {/* Timeline line */}
            <div className={`absolute left-8 top-0 bottom-0 w-0.5 ${
              isDark ? 'bg-gradient-to-b from-purple-500 to-pink-500' : 'bg-gradient-to-b from-purple-600 to-pink-600'
            }`} />

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  className="relative flex gap-8"
                  initial={{ opacity: 0, x: -30 }}
                  animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm border-2 ${
                        experience.type === 'work'
                          ? isDark 
                            ? 'bg-purple-500/20 border-purple-500 text-purple-400'
                            : 'bg-purple-500/10 border-purple-600 text-purple-600'
                          : isDark
                            ? 'bg-pink-500/20 border-pink-500 text-pink-400'
                            : 'bg-pink-500/10 border-pink-600 text-pink-600'
                      }`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {experience.type === 'work' ? <Briefcase size={24} /> : <GraduationCap size={24} />}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <motion.div
                    className={`flex-1 p-6 rounded-2xl backdrop-blur-sm border ${
                      isDark 
                        ? 'bg-gray-800/30 border-gray-700/50' 
                        : 'bg-white/50 border-gray-200/50'
                    }`}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className={`text-xl font-semibold mb-1 ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                          {experience.title}
                        </h3>
                        <p className={`text-lg font-medium ${
                          experience.type === 'work'
                            ? isDark ? 'text-purple-400' : 'text-purple-600'
                            : isDark ? 'text-pink-400' : 'text-pink-600'
                        }`}>
                          {experience.company}
                        </p>
                      </div>
                      
                      <div className={`text-sm space-y-1 text-right ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        <div className="flex items-center gap-1 justify-end">
                          <Calendar size={14} />
                          {experience.period}
                        </div>
                        <div className="flex items-center gap-1 justify-end">
                          <MapPin size={14} />
                          {experience.location}
                        </div>
                      </div>
                    </div>

                    <p className={`mb-4 leading-relaxed ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {experience.description}
                    </p>

                    <div className="space-y-2">
                      <div className={`flex items-center gap-2 text-sm font-medium ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        <Award size={16} />
                        Key Achievements
                      </div>
                      <ul className="space-y-1">
                        {experience.achievements.map((achievement, achIndex) => (
                          <motion.li
                            key={achIndex}
                            className={`text-sm flex items-start gap-2 ${
                              isDark ? 'text-gray-300' : 'text-gray-600'
                            }`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.6 + index * 0.1 + achIndex * 0.05 }}
                          >
                            <span className={`text-xs mt-1 ${
                              experience.type === 'work'
                                ? isDark ? 'text-purple-400' : 'text-purple-600'
                                : isDark ? 'text-pink-400' : 'text-pink-600'
                            }`}>
                              •
                            </span>
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
