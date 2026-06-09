import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, ArrowRight } from 'lucide-react';
import TechBadge from '../ui/TechBadge';
import { experiencesApi } from '../../services/api';

export default function Experience() {
  const [experiences, setExperiences] = useState([]);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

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
      <div className="section-divider mb-24 -mt-12" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge mb-5">Career</span>
        <h2 className="section-title">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          Professional journey building real-world systems and gaining industry experience.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div
          className="absolute left-5 top-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(to bottom, #cefe08, rgba(206,254,8,0.1), transparent)' }}
        />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp._id}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex gap-8"
            >
              {/* Timeline dot */}
              <div className="flex-shrink-0 flex flex-col items-center" style={{ marginTop: 2 }}>
                <div className="timeline-dot" />
              </div>

              {/* Card */}
              <div
                className="flex-1 glass p-6 mb-0 group"
                style={{ borderLeft: '2px solid rgba(206,254,8,0.15)' }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-heading font-bold text-white text-base leading-tight mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-accent-500 text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {exp.company}
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-slate-600 text-xs px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', fontFamily: 'Inter, sans-serif' }}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {exp.description}
                </p>

                {exp.achievements?.length > 0 && (
                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-slate-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                        <ArrowRight className="w-3.5 h-3.5 text-accent-500 mt-0.5 flex-shrink-0" />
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
