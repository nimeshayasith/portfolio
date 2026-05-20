import { motion } from 'framer-motion';
import { Github, Linkedin, Youtube, Instagram, Facebook, Download, ArrowRight } from 'lucide-react';
import AnimatedCounter from '../ui/AnimatedCounter';
import GradientText from '../ui/GradientText';

const STATS = [
  { label: 'Projects', value: 15, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'Certifications', value: 10, suffix: '+' },
];

const SOCIAL = [
  { icon: Github, href: 'https://github.com/nimeshayasith', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/nimeshayasith', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com/@nimeshayasith', label: 'YouTube' },
  { icon: Instagram, href: 'https://instagram.com/nimeshayasith', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com/nimeshayasith', label: 'Facebook' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-500/8 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '3s' }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="section-padding text-center relative z-10">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 glass px-4 py-2 mb-8 text-sm text-slate-400"
          >
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
            Available for Opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-4 leading-none"
          >
            <span className="text-white">Nimesha</span>{' '}
            <GradientText>Yasith</GradientText>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            <span className="text-slate-200 font-medium">Computer Engineering Student</span>
            <br />
            Backend &amp; DevOps Enthusiast · Building Scalable Systems
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <a href="#projects" className="btn-primary flex items-center gap-2">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="btn-outline flex items-center gap-2">
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              className="flex items-center gap-2 px-6 py-3 text-slate-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-all duration-300"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={item}
            className="flex items-center justify-center gap-4 mb-16"
          >
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 glass glass-hover flex items-center justify-center rounded-xl text-slate-400 hover:text-primary-400 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={item}
            className="grid grid-cols-3 gap-4 max-w-sm mx-auto"
          >
            {STATS.map(({ label, value, suffix }) => (
              <div key={label} className="glass p-4 text-center">
                <div className="text-2xl md:text-3xl font-heading font-bold gradient-text">
                  <AnimatedCounter target={value} suffix={suffix} />
                </div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-600">Scroll down</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-primary-500/50 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
