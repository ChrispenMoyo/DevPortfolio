import { motion } from 'framer-motion';
import { useTheme } from '@/react-app/contexts/ThemeContext';

export default function BackgroundAnimation() {
  const { isDark } = useTheme();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient blobs */}
      <motion.div
        className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-30 ${
          isDark 
            ? 'bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500' 
            : 'bg-gradient-to-br from-purple-300 via-pink-300 to-blue-300'
        }`}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div
        className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
          isDark 
            ? 'bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-500' 
            : 'bg-gradient-to-tr from-cyan-300 via-blue-300 to-purple-300'
        }`}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <motion.div
        className={`absolute top-1/2 left-1/2 w-72 h-72 rounded-full blur-3xl opacity-25 ${
          isDark 
            ? 'bg-gradient-to-r from-orange-500 via-red-500 to-pink-500' 
            : 'bg-gradient-to-r from-orange-300 via-red-300 to-pink-300'
        }`}
        animate={{
          x: [-100, 100, -100],
          y: [-50, 50, -50],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 rounded-full ${
            isDark ? 'bg-white' : 'bg-gray-700'
          } opacity-20`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
