import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import TechBadge from '../ui/TechBadge';
import { experiencesApi } from '../../services/api';

export default function Experience() {
  const [experiences, setExperiences] = useState([]);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    experiencesApi
      .getAll()
      .then(res => setExperiences(res.experiences || []))
      .catch(console.error);
  }, []);

  const formatDate = date =>
    date
      ? new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      : 'Present';

  return (
    <section id="experience" ref={ref} className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">Career</span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-500/30 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-6"
              >
                {/* Timeline dot */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 glass flex items-center justify-center rounded-2xl border border-primary-500/30">
                  <Briefcase className="w-6 h-6 text-primary-400" />
                </div>

                {/* Content */}
                <GlassCard className="flex-1 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-heading font-bold text-white text-lg">{exp.role}</h3>
                      <p className="text-primary-400 font-medium">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      {formatDate(exp.startDate)} —{' '}
                      {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-4">{exp.description}</p>

                  {exp.achievements?.length > 0 && (
                    <ul className="space-y-1.5 mb-4">
                      {exp.achievements.map((ach, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className="text-accent-500 mt-0.5">▹</span>
                          {ach}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {exp.techStack?.map(tech => (
                      <TechBadge key={tech} tech={tech} />
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
