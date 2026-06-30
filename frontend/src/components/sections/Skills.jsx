import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/* ─────────────────────────────────────────────────────────────
   Tech skill data  — uses SVG logo URLs from devicons / simple-icons CDN
   so we get real coloured icons like the Classic Portfolio Pro template
───────────────────────────────────────────────────────────── */
const SKILLS = [
  /* Backend */
  { name: 'Node.js',       level: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',         category: 'Backend'   },
  { name: 'Python',        level: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',          category: 'Backend'   },
  { name: 'Java',          level: 70, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',              category: 'Backend'   },
  { name: 'FastAPI',       level: 78, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',        category: 'Backend'   },
  { name: 'Spring Boot',   level: 68, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',         category: 'Backend'   },
  /* Frontend */
  { name: 'React',         level: 78, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',            category: 'Frontend'  },
  { name: 'Angular',       level: 72, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',    category: 'Frontend'  },
  { name: 'TypeScript',    level: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',  category: 'Frontend'  },
  { name: 'JavaScript',    level: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',  category: 'Frontend'  },
  { name: 'Tailwind CSS',  level: 82, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',category: 'Frontend'  },
  /* DevOps & Cloud */
  { name: 'Docker',        level: 82, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',          category: 'DevOps'    },
  { name: 'Kubernetes',    level: 72, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',     category: 'DevOps'    },
  { name: 'AWS',           level: 75, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', category: 'DevOps' },
  { name: 'GitHub Actions',level: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',          category: 'DevOps'    },
  { name: 'Terraform',     level: 65, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg',    category: 'DevOps'    },
  /* Databases */
  { name: 'MongoDB',       level: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',        category: 'Database'  },
  { name: 'PostgreSQL',    level: 74, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',  category: 'Database'  },
  { name: 'Firebase',      level: 76, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',         category: 'Database'  },
  { name: 'Redis',         level: 65, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',            category: 'Database'  },
  /* AI/ML */
  { name: 'TensorFlow',    level: 65, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',  category: 'AI/ML'     },
  { name: 'PyTorch',       level: 60, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',        category: 'AI/ML'     },
];

const CATEGORIES = ['All', 'Backend', 'Frontend', 'DevOps', 'Database', 'AI/ML'];

/* Animated progress bar — triggers when card scrolls into view */
function SkillBar({ level, color }) {
  const barRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setWidth(level), 150);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    if (barRef.current) obs.observe(barRef.current);
    return () => obs.disconnect();
  }, [level]);

  return (
    <div ref={barRef}>
      {/* Percentage label */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 6,
      }}>
        <span style={{ fontSize: 11, color: '#555', fontFamily: 'Inter, sans-serif' }}>Proficiency</span>
        <span style={{ fontSize: 11, fontWeight: 700, color, fontFamily: 'Inter, sans-serif' }}>{level}%</span>
      </div>
      {/* Track */}
      <div style={{
        height: 5,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 50,
        overflow: 'hidden',
      }}>
        {/* Fill */}
        <div style={{
          height: '100%',
          borderRadius: 50,
          background: `linear-gradient(90deg, ${color}bb, ${color})`,
          width: `${width}%`,
          transition: 'width 1.4s cubic-bezier(0.22,1,0.36,1)',
        }} />
      </div>
    </div>
  );
}

/* Single skill card — Classic Portfolio Pro "skill-box" style */
function SkillCard({ skill, index, inView }) {
  const { name, level, icon, category } = skill;
  const color = '#cefe08';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: '28px 20px 22px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      whileHover={{
        scale: 1.04,
        transition: { duration: 0.2 },
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(206,254,8,0.3)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.35)';
        e.currentTarget.style.background = 'rgba(206,254,8,0.04)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
      }}
    >
      {/* Subtle glow behind icon */}
      <div style={{
        position: 'absolute',
        top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 80, height: 80,
        background: 'radial-gradient(circle, rgba(206,254,8,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Icon — Classic Portfolio Pro "skill-img" */}
      <div style={{
        width: 64, height: 64,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.04)',
        border: '1.5px solid rgba(255,255,255,0.08)',
        padding: 12,
        transition: 'transform 0.3s ease',
      }}>
        <img
          src={icon}
          alt={name}
          width={36}
          height={36}
          style={{ objectFit: 'contain', display: 'block' }}
          onError={e => { e.target.style.display = 'none'; }}
        />
      </div>

      {/* Skill name — Classic Portfolio Pro "skill-heading h5" */}
      <h5 style={{
        fontFamily: 'Unbounded, sans-serif',
        fontSize: 12,
        fontWeight: 700,
        color: '#fff',
        margin: 0,
        lineHeight: 1.4,
      }}>
        {name}
      </h5>

      {/* Category tag */}
      <span style={{
        fontSize: 10,
        fontWeight: 600,
        fontFamily: 'Inter, sans-serif',
        color: '#555',
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
        margin: '-8px 0',
      }}>
        {category}
      </span>

      {/* Progress bar — Classic Portfolio Pro "skills_bar" */}
      <SkillBar level={level} color={color} />
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const filtered = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <section id="skills" ref={ref} className="section-padding">
      <div className="section-divider mb-24 -mt-12" />

      {/* ── Section Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <span className="badge mb-5">Expertise</span>
        <h2 className="section-title">
          My Works <span className="gradient-text">Skills</span>
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          Technologies and tools I use to build scalable systems and ship quality software.
        </p>
      </motion.div>

      {/* ── Category Filter Tabs ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 48 }}
      >
        {CATEGORIES.map(cat => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '7px 18px',
                borderRadius: 30,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: 'Inter, sans-serif',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: active ? '#cefe08' : 'rgba(255,255,255,0.04)',
                color: active ? '#111' : '#777',
                border: active ? '1px solid #cefe08' : '1px solid rgba(255,255,255,0.07)',
                boxShadow: active ? '0 0 18px rgba(206,254,8,0.25)' : 'none',
              }}
            >
              {cat}
            </button>
          );
        })}
      </motion.div>

      {/* ── Skills Grid — same layout as Classic Portfolio Pro owl carousel in grid form ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: 16,
        }}
      >
        {filtered.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} inView={inView} />
        ))}
      </div>
    </section>
  );
}
