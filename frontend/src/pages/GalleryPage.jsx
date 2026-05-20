import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Images, X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GlassCard from '../components/ui/GlassCard';
import { galleryApi } from '../services/api';

const CATEGORIES = [
  { value: 'all', label: 'All Memories' },
  { value: 'university', label: 'University Life' },
  { value: 'winning', label: 'Winning Moments' },
  { value: 'competition', label: 'Competitions' },
  { value: 'extracurricular', label: 'Extra-Curricular' },
  { value: 'memories', label: 'Memories' },
];

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    galleryApi.getAll()
      .then(res => {
        setItems(res.items || []);
        setFiltered(res.items || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setFiltered(activeCategory === 'all' ? items : items.filter(i => i.category === activeCategory));
  }, [activeCategory, items]);

  const next = () => setLightbox(prev => (prev + 1) % filtered.length);
  const prev = () => setLightbox(prev => (prev - 1 + filtered.length) % filtered.length);

  useEffect(() => {
    const handler = (e) => {
      if (lightbox === null) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, filtered.length]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-500/6 rounded-full blur-3xl" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="badge mb-4">Memories</span>
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-4">
            My <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Unforgettable moments from university life, competitions, winning celebrations, and extra-curricular adventures.
          </p>
        </motion.div>
      </div>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.value
                  ? 'bg-primary-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]'
                  : 'glass glass-hover text-slate-400'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-20">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="aspect-square glass animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 mb-20">
            <Images className="w-16 h-16 mx-auto mb-4 text-slate-600" />
            <p className="text-slate-400 text-lg">No photos in this category yet</p>
            <p className="text-slate-600 text-sm mt-2">Check back soon — memories coming!</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 mb-20">
              {filtered.map((item, i) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="break-inside-avoid mb-4"
                >
                  <div
                    onClick={() => setLightbox(i)}
                    className="relative group cursor-pointer rounded-2xl overflow-hidden glass"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                      {item.description && (
                        <p className="text-slate-300 text-xs mt-1 line-clamp-2">{item.description}</p>
                      )}
                      {item.date && (
                        <div className="flex items-center gap-1 text-slate-400 text-xs mt-2">
                          <Calendar className="w-3 h-3" />
                          {new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </div>
                      )}
                    </div>
                    {/* Category badge */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="badge text-xs capitalize">{item.category}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white p-2 z-10">
            <X className="w-6 h-6" />
          </button>
          {filtered.length > 1 && (
            <>
              <button onClick={e => { e.stopPropagation(); prev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 glass rounded-xl z-10">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={e => { e.stopPropagation(); next(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 glass rounded-xl z-10">
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <div className="flex flex-col items-center gap-4 max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <img
              src={filtered[lightbox].image}
              alt={filtered[lightbox].title}
              className="max-h-[75vh] w-auto rounded-2xl object-contain"
            />
            <div className="text-center">
              <h3 className="text-white font-semibold text-lg">{filtered[lightbox].title}</h3>
              {filtered[lightbox].description && (
                <p className="text-slate-400 text-sm mt-1">{filtered[lightbox].description}</p>
              )}
              {filtered[lightbox].date && (
                <p className="text-slate-500 text-xs mt-2 flex items-center justify-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(filtered[lightbox].date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              )}
            </div>
          </div>
          <div className="absolute bottom-4 right-6 text-slate-500 text-sm">
            {lightbox + 1} / {filtered.length}
          </div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
