export default function ProjectsSection() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution with seamless payment integration and responsive design.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      testId: 'project-ecommerce',
    },
    {
      title: 'Social Media App',
      description: 'Cross-platform mobile application with real-time messaging and social features.',
      tags: ['React Native', 'Firebase', 'Redux'],
      testId: 'project-social',
    },
    {
      title: 'AI Analytics Dashboard',
      description: 'Machine learning powered analytics platform with real-time data visualization.',
      tags: ['Python', 'TensorFlow', 'React'],
      testId: 'project-ai',
    },
    {
      title: 'Portfolio Website',
      description: 'Minimalist portfolio showcasing modern design principles and smooth animations.',
      tags: ['TypeScript', 'Tailwind', 'Framer Motion'],
      testId: 'project-portfolio',
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with team collaboration features.',
      tags: ['Vue.js', 'Express', 'PostgreSQL'],
      testId: 'project-tasks',
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather tracking application with location-based forecasts.',
      tags: ['React', 'OpenWeather API', 'Charts.js'],
      testId: 'project-weather',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 section-animate" data-testid="projects-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gradient mb-4 stagger-child" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-muted max-w-2xl mx-auto stagger-child">
            A selection of projects that showcase my skills and creativity
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="minimal-card p-6 rounded-lg group stagger-child"
              data-testid={project.testId}
            >
              <div className="mb-4">
                <h3 className="text-xl font-medium text-primary mb-3 group-hover:text-accent transition-colors" data-testid={`${project.testId}-title`}>
                  {project.title}
                </h3>
                <p className="text-secondary leading-relaxed mb-4" data-testid={`${project.testId}-description`}>
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 text-xs bg-surface-light text-muted border border-white/5 rounded-full"
                    data-testid={`${project.testId}-tag-${tag.toLowerCase()}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-6 text-sm">
                <button 
                  className="text-accent hover:text-primary transition-colors font-medium"
                  data-testid={`${project.testId}-demo`}
                >
                  View Project
                </button>
                <button 
                  className="text-muted hover:text-secondary transition-colors font-medium"
                  data-testid={`${project.testId}-github`}
                >
                  Source Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
