import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { useTheme } from '@/react-app/contexts/ThemeContext';
import { useIntersectionObserver } from '@/react-app/hooks/useIntersectionObserver';
import { ContactMessageType } from '@/shared/types';

export default function ContactSection() {
  const { isDark } = useTheme();
  const { ref, hasIntersected } = useIntersectionObserver();
  const [formData, setFormData] = useState<ContactMessageType>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@alexchen.dev',
      href: 'mailto:hello@alexchen.dev'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'San Francisco, CA',
      href: '#'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/alexchen',
      color: isDark ? 'hover:text-gray-300' : 'hover:text-gray-700'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/alexchen',
      color: 'hover:text-blue-500'
    },
    {
      icon: Twitter,
      label: 'Twitter',
      href: 'https://twitter.com/alexchen',
      color: 'hover:text-blue-400'
    },
    {
      icon: Mail,
      label: 'Dribbble',
      href: 'https://dribbble.com/alexchen',
      color: 'hover:text-pink-500'
    }
  ];

  return (
    <section id="contact" className={`py-20 ${isDark ? 'bg-gray-900/50' : 'bg-gray-50/50'}`} ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className={`text-4xl md:text-5xl font-bold text-center mb-4 font-space-grotesk ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, y: 30 }}
            animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Let's Work Together
          </motion.h2>

          <motion.p
            className={`text-center text-lg mb-16 max-w-2xl mx-auto ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I'm always interested in new opportunities and exciting projects. 
            Let's discuss how we can bring your ideas to life.
          </motion.p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 ${
                        isDark
                          ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20'
                          : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-600 focus:ring-purple-600/20'
                      }`}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 ${
                        isDark
                          ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20'
                          : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-600 focus:ring-purple-600/20'
                      }`}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 ${
                      isDark
                        ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20'
                        : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-600 focus:ring-purple-600/20'
                    }`}
                    placeholder="Project inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 resize-none ${
                      isDark
                        ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20'
                        : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-600 focus:ring-purple-600/20'
                    }`}
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-sm text-center"
                  >
                    Thank you! Your message has been sent successfully.
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm text-center"
                  >
                    Sorry, there was an error sending your message. Please try again.
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="space-y-8">
                <div>
                  <h3 className={`text-2xl font-semibold mb-6 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Get In Touch
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((item, index) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        className={`flex items-center gap-4 p-4 rounded-lg backdrop-blur-sm border transition-all duration-300 ${
                          isDark
                            ? 'bg-gray-800/30 border-gray-700/50 text-gray-300 hover:border-purple-500/50 hover:text-purple-400'
                            : 'bg-white/50 border-gray-200/50 text-gray-600 hover:border-purple-500/50 hover:text-purple-600'
                        }`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                        whileHover={{ y: -2 }}
                      >
                        <div className={`p-2 rounded-lg ${
                          isDark ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-500/10 text-purple-600'
                        }`}>
                          <item.icon size={20} />
                        </div>
                        <div>
                          <div className="font-medium">{item.label}</div>
                          <div className="text-sm opacity-75">{item.value}</div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className={`text-2xl font-semibold mb-6 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Follow Me
                  </h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-lg backdrop-blur-sm border transition-all duration-300 ${
                          isDark
                            ? 'bg-gray-800/30 border-gray-700/50 text-gray-400 hover:border-purple-500/50'
                            : 'bg-white/50 border-gray-200/50 text-gray-600 hover:border-purple-500/50'
                        } ${social.color}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={hasIntersected ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 1.3 + index * 0.1 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <social.icon size={20} />
                        <span className="sr-only">{social.label}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
