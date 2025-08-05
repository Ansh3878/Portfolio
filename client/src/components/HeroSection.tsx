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
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden" data-testid="hero-section">
      <div className="text-center z-10 animate-slide-up">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-pulse-subtle" data-testid="hero-title">
          <span className="text-gradient">Anshul</span>
          <br />
          <span className="text-white">Sharma</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-2xl mx-auto" data-testid="hero-subtitle">
          Full Stack Developer & UI/UX Designer crafting digital experiences with precision and creativity
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToProjects}
            className="glass-morphism px-8 py-4 rounded-2xl hover-lift font-semibold"
            data-testid="button-view-work"
          >
            View My Work
          </button>
          <button
            onClick={scrollToContact}
            className="bg-apple-blue px-8 py-4 rounded-2xl hover-lift font-semibold"
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </button>
        </div>
      </div>
      
      {/* 3D Rotating Cube */}
      <div className="absolute top-1/2 right-10 hidden lg:block" data-testid="hero-3d-container">
        <ThreeDCube />
      </div>
    </section>
  );
}
