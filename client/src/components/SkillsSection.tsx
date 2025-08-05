import SkillCard from './SkillCard';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      testId: 'skill-card-frontend',
      skills: [
        { name: 'React/Next.js', percentage: 95 },
        { name: 'TypeScript', percentage: 90 },
        { name: 'Tailwind CSS', percentage: 92 },
      ],
    },
    {
      title: 'Backend Development',
      testId: 'skill-card-backend',
      skills: [
        { name: 'Node.js', percentage: 88 },
        { name: 'Python', percentage: 85 },
        { name: 'MongoDB', percentage: 80 },
      ],
    },
    {
      title: 'UI/UX Design',
      testId: 'skill-card-design',
      skills: [
        { name: 'Figma', percentage: 93 },
        { name: 'Adobe Creative Suite', percentage: 87 },
        { name: 'Prototyping', percentage: 90 },
      ],
    },
    {
      title: 'Mobile Development',
      testId: 'skill-card-mobile',
      skills: [
        { name: 'React Native', percentage: 85 },
        { name: 'Flutter', percentage: 75 },
        { name: 'iOS/Android', percentage: 80 },
      ],
    },
    {
      title: 'DevOps & Cloud',
      testId: 'skill-card-devops',
      skills: [
        { name: 'AWS', percentage: 82 },
        { name: 'Docker', percentage: 78 },
        { name: 'CI/CD', percentage: 85 },
      ],
    },
    {
      title: 'AI & Machine Learning',
      testId: 'skill-card-ai',
      skills: [
        { name: 'TensorFlow', percentage: 70 },
        { name: 'OpenAI APIs', percentage: 88 },
        { name: 'Data Analysis', percentage: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 section-animate" data-testid="skills-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gradient mb-4 stagger-child" data-testid="skills-title">
            Skills & Expertise
          </h2>
          <p className="text-muted max-w-2xl mx-auto stagger-child">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              title={category.title}
              skills={category.skills}
              testId={category.testId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
