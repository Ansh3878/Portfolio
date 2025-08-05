import ThreeDCube from './ThreeDCube';

export default function HeroSection() {
  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative" data-testid="hero-section">
      <div className="max-w-4xl mx-auto text-center px-6 z-10">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-light mb-6 leading-tight" data-testid="hero-title">
            <span className="block text-primary">Anshul Sharma</span>
            <span className="block text-secondary text-2xl md:text-3xl font-normal mt-4">
              Full Stack Developer
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted mb-12 max-w-2xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            Crafting digital experiences with precision and creativity. Specializing in modern web technologies and innovative solutions.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{animationDelay: '0.3s'}}>
          <button
            onClick={scrollToProjects}
            className="px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-white transition-all duration-300 font-medium"
            data-testid="button-view-work"
          >
            View Work
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-3 bg-accent text-white hover:bg-accent/80 transition-all duration-300 font-medium"
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </button>
        </div>
      </div>
      
      {/* 3D Element positioned subtly */}
      <div className="absolute bottom-20 right-10 opacity-30 hidden lg:block parallax" data-testid="hero-3d-container">
        <ThreeDCube />
      </div>
    </section>
  );
}
