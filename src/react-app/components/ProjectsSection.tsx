import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { useTheme } from '@/react-app/contexts/ThemeContext';
import { useIntersectionObserver } from '@/react-app/hooks/useIntersectionObserver';

const projects = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A modern, responsive e-commerce platform built with React, Redux, and Node.js. Features include user authentication, product catalog, shopping cart, and payment integration.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600&h=400',
    techStack: ['React', 'Redux', 'Node.js', 'MongoDB', 'Stripe'],
    githubUrl: 'https://github.com/example/ecommerce',
    liveUrl: 'https://ecommerce-demo.com'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=600&h=400',
    techStack: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
    githubUrl: 'https://github.com/example/task-manager',
    liveUrl: 'https://taskmanager-demo.com'
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'A beautiful weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=600&h=400',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'OpenWeather API'],
    githubUrl: 'https://github.com/example/weather-dashboard',
    liveUrl: 'https://weather-demo.com'
  },
  {
    id: '4',
    title: 'Social Media Analytics',
    description: 'A comprehensive analytics dashboard for social media management with data visualization and reporting features.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400',
    techStack: ['React', 'D3.js', 'Express', 'PostgreSQL'],
    githubUrl: 'https://github.com/example/social-analytics',
    liveUrl: 'https://analytics-demo.com'
  },
  {
    id: '5',
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing creative projects with smooth animations and interactive elements.',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=600&h=400',
    techStack: ['React', 'Framer Motion', 'Tailwind CSS'],
    githubUrl: 'https://github.com/example/portfolio',
    liveUrl: 'https://portfolio-demo.com'
  },
  {
    id: '6',
    title: 'Fitness Tracking App',
    description: 'A comprehensive fitness tracking application with workout plans, progress monitoring, and social features.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600&h=400',
    techStack: ['React Native', 'Firebase', 'Redux', 'Chart.js'],
    githubUrl: 'https://github.com/example/fitness-tracker',
    liveUrl: 'https://fitness-demo.com'
  }
];

export default function ProjectsSection() {
  const { isDark } = useTheme();
  const { ref, hasIntersected } = useIntersectionObserver();

  return (
    <section id="projects" className={`py-20 ${isDark ? 'bg-gray-900/50' : 'bg-gray-50/50'}`} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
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
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`group relative rounded-2xl overflow-hidden backdrop-blur-sm border transition-all duration-300 ${
                  isDark 
                    ? 'bg-gray-800/30 border-gray-700/50 hover:border-purple-500/50' 
                    : 'bg-white/50 border-gray-200/50 hover:border-purple-500/50'
                } hover:shadow-2xl`}
                initial={{ opacity: 0, y: 30 }}
                animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay buttons */}
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} />
                    </motion.a>
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={16} />
                      </motion.a>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {project.title}
                  </h3>
                  
                  <p className={`text-sm mb-4 leading-relaxed ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          isDark
                            ? 'bg-gray-700/50 text-purple-400 border border-gray-600/50'
                            : 'bg-purple-50 text-purple-600 border border-purple-200'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                        isDark 
                          ? 'text-gray-400 hover:text-purple-400' 
                          : 'text-gray-600 hover:text-purple-600'
                      }`}
                    >
                      <Github size={16} />
                      Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                          isDark 
                            ? 'text-gray-400 hover:text-purple-400' 
                            : 'text-gray-600 hover:text-purple-600'
                        }`}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
