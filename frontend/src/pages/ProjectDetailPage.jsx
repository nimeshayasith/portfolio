import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowLeft, Calendar, Tag, ChevronLeft, ChevronRight, X, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GlassCard from '../components/ui/GlassCard';
import TechBadge from '../components/ui/TechBadge';
import { projectsApi } from '../services/api';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null); // index
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [readmeContent, setReadmeContent] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    projectsApi.getOne(id)
      .then(res => {
        setProject(res.project);
        // Fetch README if available
        if (res.project?.readme?.url) {
          fetch(res.project.readme.url)
            .then(r => r.text())
            .then(text => setReadmeContent(text))
            .catch(() => setReadmeContent(''));
        }
        // Fetch related from same category
        return projectsApi.getAll({ limit: 4 });
      })
      .then(res => {
        setRelatedProjects((res.projects || []).filter(p => p._id !== id).slice(0, 3));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const screenshots = project?.screenshots || [];

  const nextSlide = () => setLightbox(prev => (prev + 1) % screenshots.length);
  const prevSlide = () => setLightbox(prev => (prev - 1 + screenshots.length) % screenshots.length);

  useEffect(() => {
    const handler = (e) => {
      if (lightbox === null) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, screenshots.length]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-screen gap-4">
          <p className="text-slate-400 text-lg">Project not found</p>
          <Link to="/projects" className="btn-primary">Back to Projects</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 md:px-8 pt-28 pb-20">
        {/* Back */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/projects" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Projects
          </Link>
        </motion.div>

        {/* Hero image */}
        {project.image && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="w-full h-72 md:h-96 rounded-2xl overflow-hidden mb-8 glass"
          >
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                {project.featured && <span className="badge">Featured</span>}
                {project.category && <span className="badge">{project.category.name}</span>}
                {project.subCategory && (
                  <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-accent-500/20 text-accent-300 border border-accent-500/30">
                    {project.subCategory.name}
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4">{project.title}</h1>
              <p className="text-slate-300 text-lg leading-relaxed">{project.description}</p>
            </motion.div>

            {/* Long Description */}
            {project.longDescription && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                <GlassCard className="p-6" hover={false}>
                  <h2 className="font-heading font-bold text-white text-xl mb-4">About this Project</h2>
                  <p className="text-slate-400 leading-relaxed whitespace-pre-line">{project.longDescription}</p>
                </GlassCard>
              </motion.div>
            )}

            {/* Challenges */}
            {project.challenges && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.25 }}>
                <GlassCard className="p-6" hover={false}>
                  <h2 className="font-heading font-bold text-white text-xl mb-4">Challenges & Solutions</h2>
                  <p className="text-slate-400 leading-relaxed whitespace-pre-line">{project.challenges}</p>
                </GlassCard>
              </motion.div>
            )}

            {/* Outcomes */}
            {project.outcomes && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                <GlassCard className="p-6" hover={false}>
                  <h2 className="font-heading font-bold text-white text-xl mb-4">Outcomes & Results</h2>
                  <p className="text-slate-400 leading-relaxed whitespace-pre-line">{project.outcomes}</p>
                </GlassCard>
              </motion.div>
            )}

            {/* Screenshots */}
            {screenshots.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}>
                <h2 className="font-heading font-bold text-white text-xl mb-4">Screenshots</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {screenshots.map((shot, i) => (
                    <div
                      key={shot._id || i}
                      onClick={() => setLightbox(i)}
                      className="relative group cursor-pointer rounded-xl overflow-hidden aspect-video bg-slate-900"
                    >
                      <img src={shot.url} alt={shot.caption || `Screenshot ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                        {shot.caption && <p className="text-white text-xs">{shot.caption}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* README Markdown */}
            {readmeContent && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                <GlassCard className="p-6 md:p-8" hover={false}>
                  <h2 className="font-heading font-bold text-white text-xl mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-accent-400" />
                    README
                  </h2>
                  <div className="prose-readme">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({node, ...props}) => <h1 className="text-2xl font-heading font-black text-white mt-6 mb-3 pb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-xl font-heading font-bold text-white mt-6 mb-3 pb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }} {...props} />,
                        h3: ({node, ...props}) => <h3 className="text-lg font-heading font-bold text-white mt-4 mb-2" {...props} />,
                        h4: ({node, ...props}) => <h4 className="text-base font-heading font-semibold text-slate-200 mt-4 mb-2" {...props} />,
                        p: ({node, ...props}) => <p className="text-slate-400 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }} {...props} />,
                        a: ({node, ...props}) => <a className="text-accent-400 hover:text-accent-300 underline underline-offset-2 transition-colors" target="_blank" rel="noreferrer" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-1.5 mb-4 text-slate-400 pl-2" style={{ fontFamily: 'Inter, sans-serif' }} {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal list-inside space-y-1.5 mb-4 text-slate-400 pl-2" style={{ fontFamily: 'Inter, sans-serif' }} {...props} />,
                        li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,
                        blockquote: ({node, ...props}) => (
                          <blockquote className="my-4 pl-4 italic text-slate-500" style={{ borderLeft: '3px solid rgba(206,254,8,0.4)' }} {...props} />
                        ),
                        code: ({node, inline, className, children, ...props}) =>
                          inline ? (
                            <code className="px-1.5 py-0.5 rounded text-xs font-mono text-accent-300" style={{ background: 'rgba(206,254,8,0.08)', border: '1px solid rgba(206,254,8,0.15)' }} {...props}>{children}</code>
                          ) : (
                            <code className="block" {...props}>{children}</code>
                          ),
                        pre: ({node, ...props}) => (
                          <pre className="my-4 p-4 rounded-xl overflow-x-auto text-sm font-mono text-slate-300" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.06)' }} {...props} />
                        ),
                        table: ({node, ...props}) => (
                          <div className="overflow-x-auto my-4">
                            <table className="w-full text-sm text-slate-400" style={{ borderCollapse: 'collapse' }} {...props} />
                          </div>
                        ),
                        thead: ({node, ...props}) => <thead style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }} {...props} />,
                        th: ({node, ...props}) => <th className="px-4 py-2 text-left text-slate-300 font-semibold" {...props} />,
                        td: ({node, ...props}) => <td className="px-4 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }} {...props} />,
                        hr: ({node, ...props}) => <hr className="my-6" style={{ borderColor: 'rgba(255,255,255,0.08)' }} {...props} />,
                        strong: ({node, ...props}) => <strong className="text-slate-200 font-semibold" {...props} />,
                        em: ({node, ...props}) => <em className="text-slate-300 italic" {...props} />,
                        img: ({node, alt, src, ...props}) => (
                          <img src={src} alt={alt} className="rounded-xl my-4 max-w-full" style={{ border: '1px solid rgba(255,255,255,0.06)' }} loading="lazy" {...props} />
                        ),
                      }}
                    >
                      {readmeContent}
                    </ReactMarkdown>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {screenshots.length === 0 && !project.image && (
              <GlassCard className="p-8 text-center" hover={false}>
                <p className="text-slate-500">No screenshots available for this project yet.</p>
              </GlassCard>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Links */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <GlassCard className="p-5" hover={false}>
                <h3 className="font-heading font-bold text-white mb-4">Links</h3>
                <div className="space-y-3">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer"
                      className="flex items-center gap-3 px-4 py-3 glass glass-hover rounded-xl text-slate-300 hover:text-white transition-colors w-full">
                      <Github className="w-5 h-5 text-primary-400 flex-shrink-0" />
                      <span className="text-sm">View Source Code</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-50" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer"
                      className="flex items-center gap-3 px-4 py-3 glass glass-hover rounded-xl text-slate-300 hover:text-white transition-colors w-full">
                      <ExternalLink className="w-5 h-5 text-accent-400 flex-shrink-0" />
                      <span className="text-sm">Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-50" />
                    </a>
                  )}
                  {!project.githubUrl && !project.liveUrl && (
                    <p className="text-slate-500 text-sm">No links available</p>
                  )}
                </div>
              </GlassCard>
            </motion.div>

            {/* Tech Stack */}
            {project.techStack?.length > 0 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                <GlassCard className="p-5" hover={false}>
                  <h3 className="font-heading font-bold text-white mb-4 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-primary-400" /> Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => <TechBadge key={tech} tech={tech} />)}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Meta */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
              <GlassCard className="p-5" hover={false}>
                <h3 className="font-heading font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary-400" /> Info
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Added</span>
                    <span className="text-slate-300">
                      {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  {project.status && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Status</span>
                      <span className={`capitalize ${project.status === 'active' ? 'text-accent-400' : 'text-slate-400'}`}>
                        {project.status}
                      </span>
                    </div>
                  )}
                  {project.screenshots?.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Screenshots</span>
                      <span className="text-slate-300">{project.screenshots.length}</span>
                    </div>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mt-16">
            <h2 className="font-heading font-bold text-white text-2xl mb-6">More Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedProjects.map(p => (
                <Link key={p._id} to={`/projects/${p._id}`}>
                  <GlassCard className="overflow-hidden group">
                    <div className="h-36 bg-gradient-to-br from-primary-900/30 to-slate-900 overflow-hidden">
                      {p.image
                        ? <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                        : <div className="w-full h-full flex items-center justify-center"><span className="text-3xl font-bold text-primary-400/40">{p.title[0]}</span></div>
                      }
                    </div>
                    <div className="p-4">
                      <h3 className="text-white font-medium text-sm group-hover:text-primary-400 transition-colors">{p.title}</h3>
                      <p className="text-slate-500 text-xs mt-1 line-clamp-2">{p.description}</p>
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white p-2">
            <X className="w-6 h-6" />
          </button>
          {screenshots.length > 1 && (
            <>
              <button onClick={e => { e.stopPropagation(); prevSlide(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 glass rounded-xl">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={e => { e.stopPropagation(); nextSlide(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 glass rounded-xl">
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <img
            src={screenshots[lightbox]?.url}
            alt={screenshots[lightbox]?.caption || 'Screenshot'}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={e => e.stopPropagation()}
          />
          {screenshots[lightbox]?.caption && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-xl text-white text-sm">
              {screenshots[lightbox].caption}
            </div>
          )}
          <div className="absolute bottom-4 right-4 text-slate-400 text-sm">
            {lightbox + 1} / {screenshots.length}
          </div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
