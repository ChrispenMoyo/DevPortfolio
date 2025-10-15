import Navigation from '@/react-app/components/Navigation';
import HeroSection from '@/react-app/components/HeroSection';
import AboutSection from '@/react-app/components/AboutSection';
import SkillsSection from '@/react-app/components/SkillsSection';
import ProjectsSection from '@/react-app/components/ProjectsSection';
import ExperienceSection from '@/react-app/components/ExperienceSection';
import ContactSection from '@/react-app/components/ContactSection';
import Footer from '@/react-app/components/Footer';
import { useTheme } from '@/react-app/contexts/ThemeContext';

export default function Home() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    }`}>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
