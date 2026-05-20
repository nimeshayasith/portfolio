import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import GlassCard from '../ui/GlassCard';
import TechBadge from '../ui/TechBadge';
import { SkeletonCard } from '../ui/SkeletonLoader';
import { projectsApi, categoriesApi } from '../../services/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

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
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A collection of projects spanning software engineering, DevOps, and AI/ML.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-primary-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                : 'glass glass-hover text-slate-400'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.slug
                  ? 'bg-primary-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                  : 'glass glass-hover text-slate-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array(6)
              .fill(0)
              .map((_, i) => <SkeletonCard key={i} />)
          ) : (
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <GlassCard className="overflow-hidden group h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-900/30 to-slate-900">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-16 h-16 rounded-2xl bg-primary-500/20 flex items-center justify-center">
                            <span className="text-2xl font-bold text-primary-400">
                              {project.title[0]}
                            </span>
                          </div>
                        </div>
                      )}
                      {project.featured && (
                        <div className="absolute top-3 right-3 badge text-xs">Featured</div>
                      )}
                      <div className="absolute bottom-3 left-3">
                        <span className="badge text-xs">{project.category?.name}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading font-bold text-lg text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.techStack?.slice(0, 4).map(tech => (
                          <TechBadge key={tech} tech={tech} />
                        ))}
                        {project.techStack?.length > 4 && (
                          <span className="text-xs text-slate-500">
                            +{project.techStack.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Links */}
                      <div className="flex gap-3 pt-4 border-t border-white/5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary-400 transition-colors"
                          >
                            <Github className="w-4 h-4" /> Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-accent-400 transition-colors ml-auto"
                          >
                            <ExternalLink className="w-4 h-4" /> Live
                          </a>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </motion.div>
    </section>
  );
}
