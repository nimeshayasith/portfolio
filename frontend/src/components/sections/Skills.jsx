import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useRef, useState } from 'react';

const SKILLS = [
  {
    category: 'Backend',
    emoji: '⚙️',
    color: '#cefe08',
    skills: [
      { name: 'Node.js / Express',   level: 85 },
      { name: 'Python / FastAPI',    level: 80 },
      { name: 'Java / Spring Boot',  level: 70 },
      { name: 'REST API Design',     level: 88 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    emoji: '☁️',
    color: '#818cf8',
    skills: [
      { name: 'Docker / Kubernetes',     level: 82 },
      { name: 'AWS (EC2, S3, EKS)',      level: 75 },
      { name: 'CI/CD (GitHub Actions)',  level: 80 },
      { name: 'Terraform',              level: 65 },
    ],
  },
  {
    category: 'Frontend',
    emoji: '🎨',
    color: '#22d3ee',
    skills: [
      { name: 'React / Vite',         level: 78 },
      { name: 'Tailwind CSS',         level: 85 },
      { name: 'JavaScript (ES6+)',    level: 82 },
    ],
  },
  {
    category: 'AI/ML & Data',
    emoji: '🤖',
    color: '#fb923c',
    skills: [
      { name: 'Python / Scikit-learn', level: 76 },
      { name: 'TensorFlow / PyTorch',  level: 65 },
      { name: 'MLflow / MLOps',        level: 70 },
    ],
  },
];

function SkillBar({ name, level, color, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(level), delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, level, delay]);

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-slate-300" style={{ fontFamily: 'Inter, sans-serif' }}>{name}</span>
        <span className="text-xs font-bold" style={{ color, fontFamily: 'Inter, sans-serif' }}>{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill transition-all ease-out"
          style={{
            width: `${width}%`,
            transitionDuration: '1.4s',
            background: `linear-gradient(90deg, ${color}CC, ${color})`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="skills" ref={ref} className="section-padding">
      {/* Divider */}
      <div className="section-divider mb-24 -mt-12" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge mb-5">Expertise</span>
        <h2 className="section-title">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          My core competencies and proficiency levels across different domains.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILLS.map((cat, catIdx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: catIdx * 0.12 }}
            className="glass p-7"
          >
            {/* Card header */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                style={{ background: `${cat.color}12`, border: `1px solid ${cat.color}30` }}
              >
                {cat.emoji}
              </div>
              <div>
                <h3
                  className="font-heading font-bold text-base leading-tight"
                  style={{ color: cat.color }}
                >
                  {cat.category}
                </h3>
                <p className="text-slate-600 text-xs mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {cat.skills.length} skills
                </p>
              </div>
            </div>

            {/* Skill bars */}
            {cat.skills.map((skill, j) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                color={cat.color}
                delay={0.2 + catIdx * 0.1 + j * 0.08}
              />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
