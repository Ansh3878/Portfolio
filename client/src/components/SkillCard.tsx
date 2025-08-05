interface SkillCardProps {
  icon: string;
  title: string;
  skills: Array<{
    name: string;
    percentage: number;
  }>;
  testId: string;
}

export default function SkillCard({ icon, title, skills, testId }: SkillCardProps) {
  return (
    <div className="skill-card glass-morphism p-6 rounded-2xl" data-testid={testId}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-apple-blue">{title}</h3>
      <div className="space-y-2">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between" data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
              <span>{skill.name}</span>
              <span className="text-apple-green">{skill.percentage}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-apple-blue to-apple-green h-2 rounded-full transition-all duration-1000"
                style={{ width: `${skill.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
