import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BookOpen, ExternalLink } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function Blogs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="blogs" ref={ref} className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <span className="badge mb-4">Writing</span>
          <h2 className="section-title">
            <span className="gradient-text">Blog</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Sharing knowledge on backend engineering, DevOps, and cloud architecture.
          </p>
        </div>
        <div className="text-center py-16 text-slate-500">
          <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Blog posts coming soon</p>
        </div>
      </motion.div>
    </section>
  );
}
