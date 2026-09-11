import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FolderOpen,
  Tag,
  Briefcase,
  Award,
  Images,
  BookOpen,
  LogOut,
  Terminal,
} from 'lucide-react';
import useAuthStore from '../../store/authStore';

const MENU = [
  { icon: LayoutDashboard, label: 'Dashboard',     path: '/admin' },
  { icon: FolderOpen,      label: 'Projects',       path: '/admin/projects' },
  { icon: Tag,             label: 'Categories',     path: '/admin/categories' },
  { icon: Briefcase,       label: 'Experience',     path: '/admin/experiences' },
  { icon: Award,           label: 'Certifications', path: '/admin/certifications' },
  { icon: Images,          label: 'Gallery',        path: '/admin/gallery' },
  { icon: BookOpen,        label: 'Library',        path: '/admin/library' },
];

export default function AdminLayout() {
  const { isAuthenticated, logout } = useAuthStore();
  const { pathname } = useLocation();

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/5 flex flex-col">
        {/* Brand */}
        <div className="p-5 border-b border-white/5 flex items-center gap-3">
          <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-white text-sm">Admin Panel</p>
            <p className="text-slate-600 text-xs">Portfolio CMS</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {MENU.map(({ icon: Icon, label, path }) => {
            const active = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {active && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="ml-auto w-1.5 h-1.5 bg-primary-400 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/5 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
