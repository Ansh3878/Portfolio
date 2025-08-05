import { useEffect, useRef } from 'react';

interface SkillCardProps {
  title: string;
  skills: Array<{
    name: string;
    percentage: number;
  }>;
  testId: string;
}

export default function SkillCard({ title, skills, testId }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress-bar');
            progressBars.forEach((bar, index) => {
              setTimeout(() => {
                bar.classList.add('animate');
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className="minimal-card p-8 rounded-lg stagger-child" data-testid={testId}>
      <h3 className="text-xl font-medium mb-6 text-accent">{title}</h3>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2" data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
              <span className="text-secondary font-medium">{skill.name}</span>
              <span className="text-muted text-sm">{skill.percentage}%</span>
            </div>
            <div className="skill-progress h-1 rounded-full">
              <div 
                className="skill-progress-bar rounded-full"
                style={{ width: `${skill.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
