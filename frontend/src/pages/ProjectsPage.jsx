import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GlassCard from '../components/ui/GlassCard';
import TechBadge from '../components/ui/TechBadge';
import { SkeletonCard } from '../components/ui/SkeletonLoader';
import Skills from '../components/sections/Skills';
import { projectsApi, categoriesApi } from '../services/api';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    window.scrollTo(0, 0);
    const load = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          projectsApi.getAll({ limit: 50 }),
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
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/8 rounded-full blur-3xl" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="badge mb-4">Portfolio</span>
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-4">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            A showcase of work spanning software engineering, DevOps, AI/ML, and more.
          </p>
        </motion.div>
      </div>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-primary-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                : 'glass glass-hover text-slate-400'
            }`}
          >
            All ({projects.length})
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
              {cat.name} ({projects.filter(p => p.category?.slug === cat.slug).length})
            </button>
          ))}
        </div>

        {/* Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {loading
            ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : (
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => (
                  <motion.div
                    key={project._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                  >
                    <GlassCard className="overflow-hidden group h-full flex flex-col" hover={false}>
                      {/* Image */}
                      <Link to={`/projects/${project._id}`} className="block">
                        <div className="relative h-52 overflow-hidden bg-gradient-to-br from-primary-900/30 to-slate-900">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="w-20 h-20 rounded-2xl bg-primary-500/20 flex items-center justify-center">
                                <span className="text-3xl font-bold text-primary-400">{project.title[0]}</span>
                              </div>
                            </div>
                          )}
                          {project.featured && (
                            <div className="absolute top-3 right-3 badge text-xs">Featured</div>
                          )}
                          <div className="absolute bottom-3 left-3">
                            <span className="badge text-xs">{project.category?.name}</span>
                          </div>
                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-white font-medium flex items-center gap-2 glass px-4 py-2 rounded-xl">
                              View Details <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </Link>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-1">
                        <Link to={`/projects/${project._id}`}>
                          <h3 className="font-heading font-bold text-lg text-white mb-2 hover:text-primary-400 transition-colors">
                            {project.title}
                          </h3>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                        {project.techStack?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.techStack.slice(0, 5).map(tech => (
                              <TechBadge key={tech} tech={tech} />
                            ))}
                            {project.techStack.length > 5 && (
                              <span className="text-xs text-slate-500">+{project.techStack.length - 5} more</span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                          {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noreferrer"
                              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary-400 transition-colors">
                              <Github className="w-4 h-4" /> Code
                            </a>
                          )}
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer"
                              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-accent-400 transition-colors">
                              <ExternalLink className="w-4 h-4" /> Live
                            </a>
                          )}
                          <Link to={`/projects/${project._id}`}
                            className="ml-auto flex items-center gap-1 text-sm text-slate-400 hover:text-primary-400 transition-colors">
                            Details <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            )
          }
        </div>
      </div>

      {/* Skills Section embedded */}
      <div className="border-t border-white/5">
        <Skills />
      </div>

      <Footer />
    </div>
  );
}
