import { useEffect } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.section-fade-in').forEach(section => {
      observer.observe(section);
    });

    // Parallax effect for floating shapes
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const shapes = document.querySelectorAll('.floating-shape');
      
      shapes.forEach((shape, index) => {
        const speed = 0.1 + (index * 0.05);
        (shape as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-darker text-white overflow-x-hidden scroll-smooth">
      <ParticleBackground />
      
      {/* Floating Shapes */}
      <div className="floating-shape w-64 h-64 top-20 left-10 opacity-30 animate-float" style={{animationDelay: '0s'}}></div>
      <div className="floating-shape w-48 h-48 top-1/2 right-20 opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      <div className="floating-shape w-32 h-32 bottom-40 left-1/4 opacity-25 animate-float" style={{animationDelay: '4s'}}></div>

      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
