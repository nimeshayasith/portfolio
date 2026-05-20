import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import GlassCard from '../ui/GlassCard';

const SKILLS = [
  {
    category: 'Backend',
    color: 'from-primary-500 to-purple-500',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'Python / FastAPI', level: 80 },
      { name: 'Java / Spring Boot', level: 70 },
      { name: 'REST API Design', level: 88 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    color: 'from-accent-500 to-cyan-500',
    skills: [
      { name: 'Docker / Kubernetes', level: 82 },
      { name: 'AWS (EC2, S3, EKS)', level: 75 },
      { name: 'CI/CD (GitHub Actions)', level: 80 },
      { name: 'Terraform', level: 65 },
    ],
  },
  {
    category: 'Frontend',
    color: 'from-pink-500 to-orange-500',
    skills: [
      { name: 'React / Vite', level: 78 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'JavaScript (ES6+)', level: 82 },
    ],
  },
  {
    category: 'AI/ML & Data',
    color: 'from-yellow-500 to-red-500',
    skills: [
      { name: 'Python / Scikit-learn', level: 76 },
      { name: 'TensorFlow / PyTorch', level: 65 },
      { name: 'MLflow / MLOps', level: 70 },
    ],
  },
];

function SkillBar({ name, level, color, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-slate-300">{name}</span>
        <span className="text-slate-500">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref} className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">Expertise</span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((cat) => (
            <GlassCard key={cat.category} className="p-6" hover={false}>
              <h3
                className={`font-heading font-bold text-lg mb-5 bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}
              >
                {cat.category}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, j) => (
                  <SkillBar key={skill.name} {...skill} color={cat.color} delay={j * 0.1} />
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
