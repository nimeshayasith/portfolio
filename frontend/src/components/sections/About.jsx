import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Server, Cloud, Shield, ArrowRight } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Server, label: 'Backend Dev',  desc: 'Node.js · Python · Java',    color: '#cefe08' },
  { icon: Cloud,  label: 'DevOps',       desc: 'Docker · K8s · AWS',          color: '#818cf8' },
  { icon: Code2,  label: 'Full-Stack',   desc: 'React · REST APIs',           color: '#22d3ee' },
  { icon: Shield, label: 'Security',     desc: 'InfoSec · Cloud Sec',         color: '#fb923c' },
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
      {/* ── Section header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge mb-5">About Me</span>
        <h2 className="section-title">
          Who I <span className="gradient-text">Am</span>
        </h2>
        <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
          A passionate engineer turning complex problems into elegant, scalable solutions.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

        {/* ── Left – Bio & highlights ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-6"
        >
          <p className="text-slate-300 leading-relaxed text-base" style={{ fontFamily: 'Inter, sans-serif' }}>
            I'm <span className="text-white font-semibold">Nimesha Yasith</span>, a Computer
            Engineering student passionate about building robust, scalable backend systems and
            automating infrastructure with modern DevOps practices.
          </p>
          <p className="text-slate-400 leading-relaxed text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            With hands-on experience from internships at{' '}
            <span className="text-accent-500 font-medium">Boffo System Labs</span> and a DevOps
            micro-internship, I've built RESTful APIs, containerized applications, and set up
            CI/CD pipelines that ship code faster and safer.
          </p>
          <p className="text-slate-400 leading-relaxed text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            I'm fascinated by the intersection of AI/ML, cloud infrastructure, and security —
            building systems that not only work but scale intelligently.
          </p>

          <a href="#projects" className="btn-primary inline-flex mt-2" style={{ width: 'fit-content' }}>
            <span className="btn-icon">
              <ArrowRight className="w-4 h-4" />
            </span>
            See My Work
          </a>

          {/* Highlight cards */}
          <div className="grid grid-cols-2 gap-3 mt-8">
            {HIGHLIGHTS.map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass glass-hover p-4 flex items-start gap-3"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold font-heading mb-0.5">{label}</p>
                  <p className="text-slate-600 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Right – Tech Stack ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="glass p-8">
            <h3 className="font-heading font-bold text-white text-base mb-2">Tech Stack</h3>
            <p className="text-slate-600 text-xs mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Technologies I work with daily
            </p>
            <div className="flex flex-wrap gap-2.5">
              {TECH.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.04 }}
                  className="px-3 py-1.5 text-sm text-slate-400 rounded-lg cursor-default transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(206,254,8,0.4)';
                    e.currentTarget.style.color = '#cefe08';
                    e.currentTarget.style.background = 'rgba(206,254,8,0.06)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.color = '';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
