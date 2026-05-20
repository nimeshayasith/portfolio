import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, Tag, Briefcase, Award } from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard';
import { projectsApi, categoriesApi, experiencesApi, certificationsApi } from '../../services/api';

const STAT_CONFIGS = [
  { key: 'projects', label: 'Projects', icon: FolderOpen, color: 'text-primary-400', bg: 'bg-primary-500/20' },
  { key: 'categories', label: 'Categories', icon: Tag, color: 'text-accent-400', bg: 'bg-accent-500/20' },
  { key: 'experiences', label: 'Experiences', icon: Briefcase, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  { key: 'certifications', label: 'Certifications', icon: Award, color: 'text-pink-400', bg: 'bg-pink-500/20' },
];

export default function Dashboard() {
  const [stats, setStats] = useState({ projects: 0, categories: 0, experiences: 0, certifications: 0 });

  useEffect(() => {
    Promise.all([
      projectsApi.getAll({ limit: 1 }),
      categoriesApi.getAll(),
      experiencesApi.getAll(),
      certificationsApi.getAll(),
    ]).then(([p, c, e, cert]) => {
      setStats({
        projects: p.total || 0,
        categories: c.categories?.length || 0,
        experiences: e.experiences?.length || 0,
        certifications: cert.certifications?.length || 0,
      });
    }).catch(console.error);
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mt-1">Overview of your portfolio content</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {STAT_CONFIGS.map(({ key, label, icon: Icon, color, bg }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <GlassCard className="p-6" hover={false}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{label}</p>
                  <p className="text-3xl font-heading font-bold text-white mt-1">{stats[key]}</p>
                </div>
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 glass p-6 rounded-2xl">
        <h2 className="font-heading font-bold text-white mb-2">Quick Actions</h2>
        <p className="text-slate-400 text-sm">Use the sidebar to manage your portfolio content — add projects, categories, experiences, and certifications.</p>
      </div>
    </div>
  );
}
