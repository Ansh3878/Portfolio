export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 section-fade-in" data-testid="about-section">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6 text-gradient" data-testid="about-title">About Me</h2>
            <p className="text-lg text-white/80 mb-6 leading-relaxed" data-testid="about-description-1">
              I'm a passionate developer with 5+ years of experience creating innovative digital solutions. 
              My expertise spans across modern web technologies, mobile development, and user experience design.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="about-description-2">
              I believe in crafting experiences that not only look beautiful but also solve real-world problems 
              with elegant, efficient code.
            </p>
            <div className="flex space-x-4">
              <div className="glass-morphism p-4 rounded-xl text-center" data-testid="stat-projects">
                <div className="text-2xl font-bold text-apple-blue">50+</div>
                <div className="text-sm text-white/70">Projects</div>
              </div>
              <div className="glass-morphism p-4 rounded-xl text-center" data-testid="stat-years">
                <div className="text-2xl font-bold text-apple-green">5+</div>
                <div className="text-sm text-white/70">Years</div>
              </div>
              <div className="glass-morphism p-4 rounded-xl text-center" data-testid="stat-clients">
                <div className="text-2xl font-bold text-gradient">25+</div>
                <div className="text-sm text-white/70">Clients</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="glass-morphism p-8 rounded-3xl hover-lift" data-testid="about-image-container">
              <div className="w-full h-80 bg-gradient-to-br from-apple-blue/20 to-apple-green/20 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
