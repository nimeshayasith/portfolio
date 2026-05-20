import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Server, Cloud, Shield } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import GradientText from '../ui/GradientText';

const HIGHLIGHTS = [
  { icon: Server, label: 'Backend Dev', desc: 'Node.js, Python, Java' },
  { icon: Cloud, label: 'DevOps', desc: 'Docker, K8s, AWS' },
  { icon: Code2, label: 'Full-Stack', desc: 'React, REST APIs' },
  { icon: Shield, label: 'Security', desc: 'InfoSec, Cloud Sec' },
];

const TECH = [
  'Node.js', 'Python', 'Java', 'React', 'Docker', 'Kubernetes',
  'AWS', 'MongoDB', 'PostgreSQL', 'Redis', 'Terraform', 'GitHub Actions',
  'FastAPI', 'Spring Boot', 'MLflow', 'TensorFlow',
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">About Me</span>
          <h2 className="section-title">
            Who I <GradientText>Am</GradientText>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <div className="space-y-6">
            <p className="text-slate-300 leading-relaxed text-lg">
              I'm <span className="text-white font-semibold">Nimesha Yasith</span>, a Computer
              Engineering student passionate about building robust, scalable backend systems and
              automating infrastructure with modern DevOps practices.
            </p>
            <p className="text-slate-400 leading-relaxed">
              With hands-on experience from internships at{' '}
              <span className="text-primary-400 font-medium">Boffo System Labs</span> and a DevOps
              micro-internship, I've built RESTful APIs, containerized applications, and set up
              CI/CD pipelines that ship code faster and safer.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I'm fascinated by the intersection of AI/ML, cloud infrastructure, and security —
              building systems that not only work but scale intelligently.
            </p>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                <GlassCard key={label} className="p-4 flex items-start gap-3" hover={false}>
                  <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{label}</p>
                    <p className="text-slate-500 text-xs">{desc}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <GlassCard className="p-8" hover={false}>
              <h3 className="font-heading font-bold text-white text-lg mb-6">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {TECH.map(tech => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3 }}
                    className="px-3 py-1.5 glass text-sm text-slate-300 rounded-lg border border-white/5 hover:border-primary-500/40 hover:text-primary-300 transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
