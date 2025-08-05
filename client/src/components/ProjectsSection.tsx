export default function ProjectsSection() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      tags: ['React', 'Node.js', 'MongoDB'],
      testId: 'project-ecommerce',
    },
    {
      title: 'Social Media App',
      description: 'Cross-platform mobile app built with React Native and Firebase backend.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      tags: ['React Native', 'Firebase', 'Redux'],
      testId: 'project-social',
    },
    {
      title: 'AI Analytics Dashboard',
      description: 'Machine learning powered analytics platform with real-time data processing.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
      tags: ['Python', 'TensorFlow', 'Flask'],
      testId: 'project-ai',
    },
  ];

  const tagColors = {
    'React': 'bg-apple-blue/20',
    'Node.js': 'bg-apple-green/20',
    'MongoDB': 'bg-purple-500/20',
    'React Native': 'bg-apple-blue/20',
    'Firebase': 'bg-orange-500/20',
    'Redux': 'bg-yellow-500/20',
    'Python': 'bg-apple-green/20',
    'TensorFlow': 'bg-red-500/20',
    'Flask': 'bg-blue-500/20',
  };

  return (
    <section id="projects" className="py-20 px-6 section-fade-in" data-testid="projects-section">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient" data-testid="projects-title">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-morphism rounded-2xl overflow-hidden hover-lift"
              data-testid={project.testId}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
                data-testid={`${project.testId}-image`}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-apple-blue" data-testid={`${project.testId}-title`}>
                  {project.title}
                </h3>
                <p className="text-white/70 mb-4" data-testid={`${project.testId}-description`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`px-3 py-1 rounded-full text-sm ${tagColors[tag as keyof typeof tagColors] || 'bg-gray-500/20'}`}
                      data-testid={`${project.testId}-tag-${tag.toLowerCase()}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <button 
                    className="text-apple-blue hover:text-white transition-colors"
                    data-testid={`${project.testId}-demo`}
                  >
                    Live Demo
                  </button>
                  <button 
                    className="text-white/70 hover:text-white transition-colors"
                    data-testid={`${project.testId}-github`}
                  >
                    GitHub
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
