import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Terminal, ExternalLink } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about', type: 'hash' },
  { label: 'Projects', href: '/projects', type: 'page' },
  { label: 'Experience', href: '/experience', type: 'page' },
  { label: 'Certifications', href: '/certifications', type: 'page' },
  { label: 'Gallery', href: '/gallery', type: 'page' },
  { label: 'Blog', href: 'https://medium.com/@nimeshayasith', type: 'external' },
  { label: 'Contact', href: '#contact', type: 'hash' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const renderLink = (link, mobile = false) => {
    const base = mobile
      ? 'block py-3 text-slate-400 hover:text-white border-b border-white/5 last:border-0 flex items-center gap-1.5'
      : 'px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 flex items-center gap-1';

    if (link.type === 'external') {
      return (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={base} onClick={() => setMobileOpen(false)}>
          {link.label} <ExternalLink className="w-3 h-3 opacity-60" />
        </a>
      );
    }
    if (link.type === 'hash') {
      // On non-home pages, hash links go to home first
      const href = isHome ? link.href : `/${link.href}`;
      return (
        <a key={link.label} href={href} className={base} onClick={() => setMobileOpen(false)}>
          {link.label}
        </a>
      );
    }
    return (
      <Link
        key={link.label}
        to={link.href}
        onClick={() => setMobileOpen(false)}
        className={`${base} ${location.pathname === link.href ? 'text-primary-400' : ''}`}
      >
        {link.label}
      </Link>
    );
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(99,102,241,0.6)] transition-all duration-300">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <span className="font-heading font-bold text-lg gradient-text">NY</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => renderLink(link))}
        </div>

        {/* Admin Button */}
        <div className="flex items-center gap-3">
          <Link to="/admin/login" className="hidden md:block btn-outline text-sm py-2 px-4">
            Admin
          </Link>
          <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/5 px-4 pb-4"
          >
            {NAV_LINKS.map(link => renderLink(link, true))}
            <Link to="/admin/login" className="block mt-3 btn-primary text-center text-sm" onClick={() => setMobileOpen(false)}>
              Admin
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
