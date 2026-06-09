import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import TechBadge from '../ui/TechBadge';
import { SkeletonCard } from '../ui/SkeletonLoader';
import { projectsApi, categoriesApi } from '../../services/api';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [projects, setProjects]         = useState([]);
  const [categories, setCategories]     = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading]           = useState(true);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    const load = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          projectsApi.getAll({ limit: 20 }),
          categoriesApi.getAll(),
        ]);
        setProjects(pRes.projects || []);
        setCategories(cRes.categories || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter(p => p.category?.slug === activeCategory);

  return (
    <section id="projects" ref={ref} className="section-padding">
      <div className="section-divider mb-24 -mt-12" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge mb-5">Portfolio</span>
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-slate-500 max-w-xl mx-auto text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          A collection of projects spanning software engineering, DevOps, and AI/ML.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap justify-center gap-2.5 mb-12"
      >
        {['all', ...categories.map(c => c.slug)].map((slug, i) => {
          const label = slug === 'all' ? 'All' : categories.find(c => c.slug === slug)?.name || slug;
          const active = activeCategory === slug;
          return (
            <button
              key={slug}
              onClick={() => setActiveCategory(slug)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                fontFamily: 'Inter, sans-serif',
                background: active ? '#cefe08' : 'rgba(255,255,255,0.04)',
                color: active ? '#111' : '#888',
                border: active ? '1px solid #cefe08' : '1px solid rgba(255,255,255,0.07)',
                boxShadow: active ? '0 0 20px rgba(206,254,8,0.3)' : 'none',
              }}
            >
              {label}
            </button>
          );
        })}
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project._id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <div
                  className="glass overflow-hidden group h-full flex flex-col"
                  style={{ transition: 'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(206,254,8,0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a1a, #111)' }}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center"
                          style={{ background: 'rgba(206,254,8,0.08)', border: '1px solid rgba(206,254,8,0.15)' }}
                        >
                          <span className="text-2xl font-bold text-accent-500 font-heading">
                            {project.title[0]}
                          </span>
                        </div>
                      </div>
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                    {project.featured && (
                      <div className="absolute top-3 right-3 badge text-xs">Featured</div>
                    )}
                    <div className="absolute bottom-3 left-3">
                      <span className="badge text-xs">{project.category?.name}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-base text-white mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack?.slice(0, 4).map(tech => (
                        <TechBadge key={tech} tech={tech} />
                      ))}
                      {project.techStack?.length > 4 && (
                        <span className="text-xs text-slate-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                          +{project.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div
                      className="flex gap-3 pt-4"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-white transition-colors"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          <Github className="w-4 h-4" /> Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent-500 transition-colors ml-auto"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          <ExternalLink className="w-4 h-4" /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* View all */}
      {!loading && projects.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/projects" className="btn-primary inline-flex" style={{ width: 'fit-content' }}>
            <span className="btn-icon">
              <ArrowRight className="w-4 h-4" />
            </span>
            View All Projects
          </Link>
        </motion.div>
      )}
    </section>
  );
}
