import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { useTheme } from '@/react-app/contexts/ThemeContext';

export default function Footer() {
  const { isDark } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { Icon: Github, href: 'https://github.com/alexchen', label: 'GitHub' },
    { Icon: Linkedin, href: 'https://linkedin.com/in/alexchen', label: 'LinkedIn' },
    { Icon: Mail, href: 'mailto:hello@alexchen.dev', label: 'Email' },
  ];

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`relative py-12 ${isDark ? 'bg-gray-900/80' : 'bg-gray-100/80'} backdrop-blur-sm border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <motion.div
              className={`text-2xl font-bold bg-gradient-to-r ${
                isDark ? 'from-purple-400 to-pink-400' : 'from-purple-600 to-pink-600'
              } bg-clip-text text-transparent font-space-grotesk`}
              whileHover={{ scale: 1.05 }}
            >
              DevPortfolio
            </motion.div>
            <p className={`text-sm leading-relaxed ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Frontend Developer & Designer crafting exceptional digital experiences 
              with modern technologies and creative vision.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className={`text-lg font-semibold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Quick Links
            </h3>
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <motion.button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm text-left transition-colors ${
                    isDark 
                      ? 'text-gray-400 hover:text-purple-400' 
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                  whileHover={{ x: 4 }}
                >
                  {link.name}
                </motion.button>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className={`text-lg font-semibold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Connect
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg backdrop-blur-sm border transition-all duration-300 ${
                    isDark
                      ? 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-purple-500 hover:text-purple-400'
                      : 'bg-white/50 border-gray-200 text-gray-600 hover:border-purple-600 hover:text-purple-600'
                  }`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                  <span className="sr-only">{label}</span>
                </motion.a>
              ))}
            </div>
            <div className="pt-4">
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Available for freelance work
              </p>
              <motion.a
                href="mailto:hello@alexchen.dev"
                className={`text-sm font-medium transition-colors ${
                  isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'
                }`}
                whileHover={{ y: -1 }}
              >
                hello@alexchen.dev
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${
          isDark ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <div className={`flex items-center gap-2 text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <span>© {new Date().getFullYear()} Designed & Built by Alex Chen</span>
            <Heart size={16} className="text-red-500" />
          </div>

          <motion.button
            onClick={scrollToTop}
            className={`p-2 rounded-lg backdrop-blur-sm border transition-all duration-300 ${
              isDark
                ? 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-purple-500 hover:text-purple-400'
                : 'bg-white/50 border-gray-200 text-gray-600 hover:border-purple-600 hover:text-purple-600'
            }`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={18} />
            <span className="sr-only">Back to top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
