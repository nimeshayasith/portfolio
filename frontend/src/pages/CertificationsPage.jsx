import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import GlassCard from '../components/ui/GlassCard';
import { SkeletonCard } from '../components/ui/SkeletonLoader';
import { certificationsApi } from '../services/api';

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    certificationsApi.getAll()
      .then(res => setCertifications(res.certifications || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-3xl" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="badge mb-4">Credentials</span>
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white mb-4">
            My <span className="gradient-text">Certifications</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Professional certifications and credentials validating expertise across platforms.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : certifications.map((cert, i) => (
                <motion.div
                  key={cert._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <GlassCard className="overflow-hidden group h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-900/30 to-slate-900">
                      {cert.image ? (
                        <img src={cert.image} alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-20 h-20 rounded-2xl bg-primary-500/20 flex items-center justify-center group-hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all">
                            <Award className="w-10 h-10 text-primary-400" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading font-bold text-white text-lg mb-1">{cert.title}</h3>
                      <p className="text-primary-400 font-medium mb-3">{cert.issuer}</p>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-4">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(cert.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </div>
                      {cert.credentialUrl && (
                        <a href={cert.credentialUrl} target="_blank" rel="noreferrer"
                          className="mt-auto flex items-center gap-2 btn-outline text-sm py-2 justify-center">
                          <ExternalLink className="w-4 h-4" /> View Credential
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              ))
          }
        </div>

        {!loading && certifications.length === 0 && (
          <div className="text-center py-24">
            <Award className="w-16 h-16 mx-auto mb-4 text-slate-600" />
            <p className="text-slate-400">Certifications coming soon</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
