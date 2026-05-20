import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Trophy, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GlassCard from '../components/ui/GlassCard';
import TechBadge from '../components/ui/TechBadge';
import { experiencesApi } from '../services/api';

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState([]);
  const [lightbox, setLightbox] = useState({ expId: null, index: 0 });

  useEffect(() => {
    window.scrollTo(0, 0);
    experiencesApi.getAll()
      .then(res => setExperiences(res.experiences || []))
      .catch(console.error);
  }, []);

  const formatDate = d =>
    d ? new Date(d).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Present';

  const lightboxExp = experiences.find(e => e._id === lightbox.expId);
  const lightboxPhotos = lightboxExp?.photos || [];

  const nextPhoto = () => setLightbox(l => ({ ...l, index: (l.index + 1) % lightboxPhotos.length }));
  const prevPhoto = () => setLightbox(l => ({ ...l, index: (l.index - 1 + lightboxPhotos.length) % lightboxPhotos.length }));

  useEffect(() => {
    const handler = (e) => {
      if (!lightbox.expId) return;
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'Escape') setLightbox({ expId: null, index: 0 });
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, lightboxPhotos.length]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-3xl" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="badge mb-4">Career</span>
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Internships, competitions, and professional milestones along the way.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-20">
        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-500/30 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-6"
              >
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 glass flex items-center justify-center rounded-2xl border border-primary-500/30">
                  <Briefcase className="w-6 h-6 text-primary-400" />
                </div>

                <GlassCard className="flex-1 p-6" hover={false}>
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h2 className="font-heading font-bold text-white text-xl">{exp.role}</h2>
                      <p className="text-primary-400 font-semibold text-lg">{exp.company}</p>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </div>
                    </div>
                    <span className="badge capitalize">{exp.type}</span>
                  </div>

                  {/* Description */}
                  {exp.description && (
                    <p className="text-slate-300 leading-relaxed mb-5">{exp.description}</p>
                  )}

                  {/* Achievements */}
                  {exp.achievements?.length > 0 && (
                    <div className="mb-5">
                      <h3 className="text-slate-300 font-semibold text-sm mb-3 flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-yellow-400" /> Key Achievements
                      </h3>
                      <ul className="space-y-2">
                        {exp.achievements.map((ach, j) => (
                          <li key={j} className="flex items-start gap-2 text-slate-400 text-sm">
                            <span className="text-accent-500 mt-0.5 flex-shrink-0">▹</span>
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack */}
                  {exp.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {exp.techStack.map(tech => <TechBadge key={tech} tech={tech} />)}
                    </div>
                  )}

                  {/* Competition/Event Photos */}
                  {exp.photos?.length > 0 && (
                    <div>
                      <h3 className="text-slate-300 font-semibold text-sm mb-3">Photos</h3>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                        {exp.photos.map((photo, j) => (
                          <div
                            key={j}
                            onClick={() => setLightbox({ expId: exp._id, index: j })}
                            className="aspect-square rounded-xl overflow-hidden cursor-pointer group relative"
                          >
                            <img src={photo.url} alt={photo.caption || `Photo ${j + 1}`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" loading="lazy" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {experiences.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No experience entries yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Photo Lightbox */}
      {lightbox.expId && lightboxPhotos.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox({ expId: null, index: 0 })}
        >
          <button onClick={() => setLightbox({ expId: null, index: 0 })} className="absolute top-4 right-4 text-white/70 hover:text-white p-2">
            <X className="w-6 h-6" />
          </button>
          {lightboxPhotos.length > 1 && (
            <>
              <button onClick={e => { e.stopPropagation(); prevPhoto(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 glass rounded-xl">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={e => { e.stopPropagation(); nextPhoto(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 glass rounded-xl">
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <img src={lightboxPhotos[lightbox.index]?.url} alt="Event photo"
            className="max-w-full max-h-[85vh] rounded-xl object-contain" onClick={e => e.stopPropagation()} />
          {lightboxPhotos[lightbox.index]?.caption && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-xl text-white text-sm">
              {lightboxPhotos[lightbox.index].caption}
            </div>
          )}
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
