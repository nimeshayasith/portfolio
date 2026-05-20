import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { SkeletonCard } from '../ui/SkeletonLoader';
import { certificationsApi } from '../../services/api';

export default function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    certificationsApi
      .getAll()
      .then(res => setCertifications(res.certifications || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="certifications" ref={ref} className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">Credentials</span>
          <h2 className="section-title">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Professional certifications and achievements validating expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array(3)
                .fill(0)
                .map((_, i) => <SkeletonCard key={i} />)
            : certifications.map((cert, i) => (
                <motion.div
                  key={cert._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <GlassCard className="overflow-hidden group h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary-900/30 to-slate-900">
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-16 h-16 rounded-2xl bg-primary-500/20 flex items-center justify-center group-hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300">
                            <Award className="w-8 h-8 text-primary-400" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading font-bold text-white mb-1">{cert.title}</h3>
                      <p className="text-primary-400 text-sm font-medium mb-3">{cert.issuer}</p>

                      <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-4">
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
                          className="mt-auto flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary-400 transition-colors"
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
          <div className="text-center py-12 text-slate-500">
            <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Certifications coming soon</p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
