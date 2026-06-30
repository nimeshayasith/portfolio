import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BookOpen, ExternalLink, ArrowRight, Clock } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { BlogSkeletonCard } from '../ui/SkeletonLoader';
import { mediumApi } from '../../services/api';
import { Link } from 'react-router-dom';

export default function Blogs() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    mediumApi.getPosts()
      .then(res => setData(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const articles = data?.articles || [];
  const topArticles = articles.slice(0, 3);

  return (
    <section id="blogs" ref={ref} className="section-padding">
      <div className="section-divider mb-24 -mt-12" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge mb-5">Writing</span>
        <h2 className="section-title">
          Latest <span className="gradient-text">Articles</span>
        </h2>
        <p className="text-slate-500 max-w-xl mx-auto text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          Thoughts, learnings, and tutorials on software engineering and architecture.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(3).fill(0).map((_, i) => <BlogSkeletonCard key={i} />)
        ) : topArticles.length > 0 ? (
          topArticles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="overflow-hidden group h-full flex flex-col">
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden" style={{ background: '#111' }}>
                  {article.thumbnail ? (
                    <img
                      src={article.thumbnail}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-900">
                      <BookOpen className="w-10 h-10 text-slate-700" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                  
                  {article.tags?.[0] && (
                    <div className="absolute bottom-3 left-3">
                      <span className="badge text-xs bg-dark/80 backdrop-blur-md border-white/10">
                        {article.tags[0]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-white text-base mb-2 leading-tight line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <span>{new Date(article.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {article.readTime} min read
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm mb-5 line-clamp-3 flex-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {article.summary}
                  </p>

                  <a
                    href={article.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto flex items-center gap-1.5 text-sm text-accent-500 hover:text-accent-400 transition-colors font-medium w-fit"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Read on Medium <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 text-slate-500">
            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No articles available at the moment.</p>
          </div>
        )}
      </div>

      {!loading && articles.length > 0 && (
        <div className="text-center mt-12">
          <Link to="/blogs" className="btn-primary inline-flex" style={{ width: 'fit-content' }}>
            <span className="btn-icon">
              <ArrowRight className="w-4 h-4" />
            </span>
            View All Articles
          </Link>
        </div>
      )}
    </section>
  );
}
