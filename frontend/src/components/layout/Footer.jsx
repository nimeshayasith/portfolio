import { Github, Linkedin, Youtube, Twitter, Terminal, Heart, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const SOCIAL = [
  { icon: Github, href: 'https://github.com/nimeshayasith', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/nimeshayasith', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com/@nimeshayasith', label: 'YouTube' },
  { icon: Instagram, href: 'https://instagram.com/nimeshayasith', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com/nimeshayasith', label: 'Facebook' },
];

const NAV_LINKS = [
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certifications', to: '/certifications' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', href: 'https://medium.com/@nimeshayasith', external: true },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-heading font-bold text-white">Nimesha Yasith</p>
              <p className="text-slate-500 text-xs">Backend & DevOps Enthusiast</p>
            </div>
          </Link>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map(link => (
              link.to ? (
                <Link key={link.label} to={link.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ) : (
                <a key={link.label} href={link.href} target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className="text-sm text-slate-400 hover:text-white transition-colors">
                  {link.label}
                </a>
              )
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="w-9 h-9 glass glass-hover flex items-center justify-center rounded-xl text-slate-400 hover:text-primary-400 transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-600 text-sm flex items-center justify-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> by Nimesha Yasith &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
