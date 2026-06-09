import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink, Calendar, ArrowRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { SkeletonCard } from '../ui/SkeletonLoader';
import { certificationsApi } from '../../services/api';
import { Link } from 'react-router-dom';

export default function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    certificationsApi
      .getAll()
      .then(res => setCertifications(res.certifications || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="certifications" ref={ref} className="section-padding">
      <div className="section-divider mb-24 -mt-12" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge mb-5">Credentials</span>
        <h2 className="section-title">
          <span className="gradient-text">Certifications</span>
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          Professional certifications and achievements validating expertise.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading
          ? Array(3).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : certifications.map((cert, i) => (
              <motion.div
                key={cert._id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="overflow-hidden group h-full flex flex-col">
                  {/* Image area */}
                  <div
                    className="relative h-40 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, #1a1a1a, #111)' }}
                  >
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center"
                          style={{ background: 'rgba(206,254,8,0.08)', border: '1px solid rgba(206,254,8,0.15)' }}
                        >
                          <Award className="w-8 h-8" style={{ color: '#cefe08' }} />
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-white text-sm mb-1 leading-tight">
                      {cert.title}
                    </h3>
                    <p
                      className="text-accent-500 text-sm font-medium mb-3"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {cert.issuer}
                    </p>

                    <div
                      className="flex items-center gap-1.5 text-slate-600 text-xs mb-4"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(cert.date).toLocaleDateString('en-US', {
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent-500 transition-colors"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <ExternalLink className="w-4 h-4" /> View Credential
                      </a>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
      </div>

      {!loading && certifications.length === 0 && (
        <div className="text-center py-16 text-slate-700">
          <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p style={{ fontFamily: 'Inter, sans-serif' }}>Certifications coming soon</p>
        </div>
      )}

      {!loading && certifications.length > 0 && (
        <div className="text-center mt-12">
          <Link to="/certifications" className="btn-primary inline-flex" style={{ width: 'fit-content' }}>
            <span className="btn-icon">
              <ArrowRight className="w-4 h-4" />
            </span>
            View All
          </Link>
        </div>
      )}
    </section>
  );
}
