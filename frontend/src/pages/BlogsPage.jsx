import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, BookOpen, Clock, TrendingUp, SlidersHorizontal, ChevronDown, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GlassCard from '../components/ui/GlassCard';
import { BlogSkeletonCard } from '../components/ui/SkeletonLoader';
import { mediumApi } from '../services/api';

export default function BlogsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Filters & Sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // newest, oldest, popular
  const [visibleCount, setVisibleCount] = useState(6);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Blog | Nimesha Yasith';
    
    mediumApi.getPosts()
      .then(res => setData(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const allTags = useMemo(() => {
    if (!data?.articles) return [];
    const tags = new Set();
    data.articles.forEach(a => a.tags?.forEach(t => tags.add(t)));
    return ['All', ...Array.from(tags)];
  }, [data]);

  const filteredAndSortedArticles = useMemo(() => {
    if (!data?.articles) return [];
    
    let result = [...data.articles];
    
    // Filter by tag
    if (activeTag !== 'All') {
      result = result.filter(a => a.tags?.includes(activeTag));
    }
    
    // Filter by search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.summary.toLowerCase().includes(q) ||
        a.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    
    // Sort
    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.pubDate) - new Date(a.pubDate);
      if (sortBy === 'oldest') return new Date(a.pubDate) - new Date(b.pubDate);
      if (sortBy === 'popular') return (b.popularityScore || 0) - (a.popularityScore || 0);
      return 0;
    });
    
    return result;
  }, [data, activeTag, searchTerm, sortBy]);

  const visibleArticles = filteredAndSortedArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedArticles.length;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Medium <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Deep dives, tutorials, and thoughts on backend engineering, cloud architecture, and DevOps.
            </p>
          </motion.div>

          {/* Author Profile Card */}
          {data?.author && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-16 max-w-3xl mx-auto"
            >
              <GlassCard className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left hover:border-white/10 hover:-translate-y-0" hover={false}>
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent-500/30 p-1 shrink-0">
                  <img 
                    src={data.author.avatar || data.author.avatarFallback} 
                    alt={data.author.name} 
                    className="w-full h-full rounded-full object-cover"
                    onError={(e) => { e.target.src = data.author.avatarFallback; }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold font-heading text-white mb-2">{data.author.name}</h3>
                  <p className="text-slate-400 text-sm mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>{data.author.bio}</p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                    <span className="badge">
                      <BookOpen className="w-3 h-3" /> {data.author.totalArticles} Articles
                    </span>
                    <a 
                      href={data.author.profileUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-sm font-medium text-accent-500 hover:text-accent-400 flex items-center gap-1.5 transition-colors"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Follow on Medium <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Filters & Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 flex flex-col md:flex-row gap-4 justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10"
          >
            {/* Search */}
            <div className="relative w-full md:w-auto md:min-w-[300px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-black/20 border border-white/10 rounded-full py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            <div className="flex w-full md:w-auto gap-4 flex-wrap items-center">
              {/* Sort By */}
              <div className="relative flex items-center gap-2 bg-black/20 px-4 py-2.5 rounded-full border border-white/10 w-full sm:w-auto">
                <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-400 font-medium hidden sm:inline" style={{ fontFamily: 'Inter, sans-serif' }}>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm text-white focus:outline-none cursor-pointer appearance-none pr-6 w-full sm:w-auto"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <option value="newest" className="bg-slate-900">Newest First</option>
                  <option value="oldest" className="bg-slate-900">Oldest First</option>
                  <option value="popular" className="bg-slate-900">Most Popular</option>
                </select>
                <ChevronDown className="w-3 h-3 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-2 mb-12 justify-center"
          >
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  activeTag === tag 
                    ? 'bg-accent-500 text-black shadow-[0_0_15px_rgba(206,254,8,0.3)]' 
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {tag}
              </button>
            ))}
          </motion.div>

          {/* Grid Layout - Masonry feel using CSS columns if requested, or responsive grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {loading ? (
              Array(6).fill(0).map((_, i) => <BlogSkeletonCard key={i} />)
            ) : visibleArticles.length > 0 ? (
              <AnimatePresence mode="popLayout">
                {visibleArticles.map((article, i) => (
                  <motion.div
                    key={article.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <GlassCard className="overflow-hidden group h-full flex flex-col">
                      <div className="relative h-56 overflow-hidden bg-[#111]">
                        {article.thumbnail ? (
                          <img
                            src={article.thumbnail}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-slate-900">
                            <BookOpen className="w-12 h-12 text-slate-700" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
                        
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                          {article.tags?.slice(0, 3).map(tag => (
                            <span key={tag} className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full bg-dark/60 backdrop-blur-md border border-white/10 text-white">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-3 text-xs text-slate-400 mb-3 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                          <span>{new Date(article.pubDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-600" />
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {article.readTime} min read
                          </span>
                        </div>
                        
                        <h3 className="font-heading font-bold text-lg text-white mb-3 leading-snug group-hover:text-accent-500 transition-colors">
                          <a href={article.link} target="_blank" rel="noreferrer" className="outline-none">
                            {article.title}
                          </a>
                        </h3>
                        
                        <p className="text-slate-400 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                          {article.summary}
                        </p>

                        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                          <a
                            href={article.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-accent-500 transition-colors"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            Read Article <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                          </a>
                          
                          {sortBy === 'popular' && article.popularityScore > 0 && (
                            <div className="flex items-center gap-1 text-xs text-accent-500" title="Trending Score">
                              <TrendingUp className="w-3.5 h-3.5" /> {(article.popularityScore).toFixed(0)}
                            </div>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              <div className="col-span-full py-20 text-center">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-slate-700 opacity-50" />
                <h3 className="text-xl font-bold text-white mb-2 font-heading">No articles found</h3>
                <p className="text-slate-500 max-w-sm mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {searchTerm || activeTag !== 'All' 
                    ? "We couldn't find any articles matching your current filters. Try adjusting them."
                    : "Looks like there are no articles available on Medium right now."}
                </p>
                {(searchTerm || activeTag !== 'All') && (
                  <button 
                    onClick={() => { setSearchTerm(''); setActiveTag('All'); }}
                    className="mt-6 btn-outline"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Load More */}
          {!loading && hasMore && visibleArticles.length > 0 && (
            <div className="mt-16 text-center">
              <button
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="btn-outline"
              >
                Load More Articles
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}


