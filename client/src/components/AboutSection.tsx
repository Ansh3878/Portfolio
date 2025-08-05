export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 section-animate" data-testid="about-section">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-8 text-gradient stagger-child" data-testid="about-title">About</h2>
          <div className="space-y-6 text-secondary leading-relaxed">
            <p className="text-lg stagger-child" data-testid="about-description-1">
              I'm a passionate developer with 5+ years of experience creating innovative digital solutions. 
              My expertise spans across modern web technologies, mobile development, and user experience design.
            </p>
            <p className="text-lg stagger-child" data-testid="about-description-2">
              I believe in crafting experiences that not only look beautiful but also solve real-world problems 
              with elegant, efficient code.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center stagger-child" data-testid="stat-projects">
            <div className="text-3xl font-light text-accent mb-2">50+</div>
            <div className="text-sm text-muted uppercase tracking-wider">Projects</div>
          </div>
          <div className="text-center stagger-child" data-testid="stat-years">
            <div className="text-3xl font-light text-accent mb-2">5+</div>
            <div className="text-sm text-muted uppercase tracking-wider">Years</div>
          </div>
          <div className="text-center stagger-child" data-testid="stat-clients">
            <div className="text-3xl font-light text-accent mb-2">25+</div>
            <div className="text-sm text-muted uppercase tracking-wider">Clients</div>
          </div>
        </div>
      </div>
    </section>
  );
}
