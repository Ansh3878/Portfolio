import SkillCard from './SkillCard';

export default function SkillsSection() {
  const skillCategories = [
    {
      icon: '⚛️',
      title: 'Frontend Development',
      testId: 'skill-card-frontend',
      skills: [
        { name: 'React/Next.js', percentage: 95 },
        { name: 'TypeScript', percentage: 90 },
        { name: 'Tailwind CSS', percentage: 92 },
      ],
    },
    {
      icon: '🚀',
      title: 'Backend Development',
      testId: 'skill-card-backend',
      skills: [
        { name: 'Node.js', percentage: 88 },
        { name: 'Python', percentage: 85 },
        { name: 'MongoDB', percentage: 80 },
      ],
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      testId: 'skill-card-design',
      skills: [
        { name: 'Figma', percentage: 93 },
        { name: 'Adobe Creative Suite', percentage: 87 },
        { name: 'Prototyping', percentage: 90 },
      ],
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      testId: 'skill-card-mobile',
      skills: [
        { name: 'React Native', percentage: 85 },
        { name: 'Flutter', percentage: 75 },
        { name: 'iOS/Android', percentage: 80 },
      ],
    },
    {
      icon: '☁️',
      title: 'DevOps & Cloud',
      testId: 'skill-card-devops',
      skills: [
        { name: 'AWS', percentage: 82 },
        { name: 'Docker', percentage: 78 },
        { name: 'CI/CD', percentage: 85 },
      ],
    },
    {
      icon: '🤖',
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
    <section id="skills" className="py-20 px-6 section-fade-in" data-testid="skills-section">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 text-gradient" data-testid="skills-title">
          Skills & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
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
