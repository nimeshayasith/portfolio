import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Monitor, Globe, FileCode2, ShoppingBag, LayoutDashboard,
  CheckCircle2, ExternalLink, Github, Sparkles, ArrowRight,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/* ─────────────────────────────────────────────────────
   ① REAL completed business project
───────────────────────────────────────────────────── */
const REAL_PROJECTS = [
  {
    _id: 'real-1',
    title: 'Yasas Enterprises — Inventory & Sales System',
    description:
      'A full-featured desktop inventory and sales management system built for a hardware/distribution business. Covers stock tracking, sales orders, purchase orders, receipts, customer & supplier management, reporting, and offline-first sync.',
    clientName: 'Yasas Enterprises',
    clientType: 'Hardware / Distribution business',
    techStack: ['Angular', 'Electron', 'TypeScript', 'Firebase Firestore', 'IndexedDB', 'RxJS', 'XLSX'],
    highlights: [
      'Role-based access control (Admin / Cashier)',
      'Offline-first with background Firestore sync',
      'CSV / Excel report export & print layouts',
      'Bulk batch writes for faster sales order saves',
      'Real-time inventory & stock adjustment tracking',
    ],
    paid: true,
    featured: true,
    status: 'Completed',
    statusColor: '#cefe08',
  },
];

/* ─────────────────────────────────────────────────────
   ② Services / what I offer (not yet done — advertisement)
───────────────────────────────────────────────────── */
const SERVICES = [
  {
    Icon: Globe,
    title: 'WordPress Websites',
    color: '#21759b',
    desc: 'Business and personal websites built on WordPress with custom themes, Elementor page builder, and SEO optimisation — fast delivery, mobile-first.',
    tags: ['WordPress', 'Elementor', 'CSS', 'SEO'],
  },
  {
    Icon: FileCode2,
    title: 'Portfolio Websites',
    color: '#cefe08',
    desc: 'Professional portfolio sites that showcase your work beautifully — built on WordPress or as custom-coded React/Vite applications.',
    tags: ['React', 'WordPress', 'Tailwind CSS'],
  },
  {
    Icon: LayoutDashboard,
    title: 'Tourism & Travel Sites',
    color: '#22d3ee',
    desc: 'Responsive tourism websites with destination showcases, booking enquiry forms, photo galleries, and Google Maps integrations.',
    tags: ['WordPress', 'PHP', 'Maps API'],
  },
  {
    Icon: Monitor,
    title: 'Business Desktop Apps',
    color: '#818cf8',
    desc: 'Windows desktop applications for business workflows — inventory, sales, or custom reporting — using Angular + Electron + Firebase.',
    tags: ['Angular', 'Electron', 'Firebase'],
  },
  {
    Icon: ShoppingBag,
    title: 'E-Commerce Stores',
    color: '#fb923c',
    desc: 'Online shops with WooCommerce or custom React storefronts, product management, cart, and payment gateway integration.',
    tags: ['WooCommerce', 'WordPress', 'Stripe'],
  },
  {
    Icon: LayoutDashboard,
    title: 'Sales Management Systems',
    color: '#a78bfa',
    desc: 'Custom small-business tools for tracking sales, inventory, customers, and generating simple financial reports.',
    tags: ['Angular', 'Node.js', 'MongoDB'],
  },
];

/* ─── Card: completed project ─── */
function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(206,254,8,0.2)',
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 0 40px rgba(206,254,8,0.05)',
      }}
    >
      {/* Header band */}
      <div style={{
        padding: '24px 28px 20px',
        background: 'linear-gradient(135deg, rgba(206,254,8,0.08), rgba(206,254,8,0.02))',
        borderBottom: '1px solid rgba(206,254,8,0.1)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        <div>
          <h3 style={{
            fontFamily: 'Unbounded, sans-serif',
            fontSize: 16, fontWeight: 800,
            color: '#fff', marginBottom: 6,
          }}>
            {project.title}
          </h3>
          <p style={{
            fontSize: 12, color: '#888',
            fontFamily: 'Inter, sans-serif',
          }}>
            {project.clientName} · {project.clientType}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {project.paid && (
            <span style={{
              padding: '4px 12px', borderRadius: 20,
              background: 'rgba(206,254,8,0.12)', border: '1px solid rgba(206,254,8,0.3)',
              fontSize: 11, fontWeight: 700, color: '#cefe08',
              fontFamily: 'Inter, sans-serif',
            }}>
              💰 Paid Project
            </span>
          )}
          <span style={{
            padding: '4px 12px', borderRadius: 20,
            background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)',
            fontSize: 11, fontWeight: 700, color: '#4ade80',
            fontFamily: 'Inter, sans-serif',
          }}>
            ✓ Completed
          </span>
        </div>
      </div>

      <div style={{ padding: '24px 28px', display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, flexWrap: 'wrap' }}>

        {/* Left: description + highlights */}
        <div>
          <p style={{
            fontSize: 14, color: '#666',
            fontFamily: 'Inter, sans-serif', lineHeight: 1.8,
            marginBottom: 20,
          }}>
            {project.description}
          </p>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {project.highlights.map(h => (
              <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 style={{ width: 14, height: 14, color: '#cefe08', marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: '#888', fontFamily: 'Inter, sans-serif' }}>{h}</span>
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 20 }}>
            {project.techStack.map(t => (
              <span key={t} style={{
                padding: '4px 10px', borderRadius: 6,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                fontSize: 11, color: '#555',
                fontFamily: 'Inter, sans-serif',
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Card: service offering ─── */
function ServiceCard({ service, index, inView }) {
  const { Icon, title, color, desc, tags } = service;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 24 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.08 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 18,
        padding: '28px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.borderColor = `${color}40`;
        e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3), 0 0 24px ${color}15`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* "Available" ribbon */}
      <div style={{
        position: 'absolute', top: 14, right: 14,
        display: 'flex', alignItems: 'center', gap: 4,
        padding: '3px 9px', borderRadius: 20,
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        fontSize: 10, fontWeight: 600, color: '#555',
        fontFamily: 'Inter, sans-serif',
      }}>
        <Sparkles style={{ width: 10, height: 10 }} />
        Available
      </div>

      {/* Icon */}
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: `${color}15`, border: `1px solid ${color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon style={{ width: 24, height: 24, color }} />
      </div>

      {/* Title */}
      <h4 style={{
        fontFamily: 'Unbounded, sans-serif',
        fontSize: 13, fontWeight: 700,
        color: '#fff', margin: 0,
      }}>
        {title}
      </h4>

      {/* Description */}
      <p style={{
        fontSize: 13, color: '#555',
        fontFamily: 'Inter, sans-serif',
        lineHeight: 1.7, margin: 0, flex: 1,
      }}>
        {desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {tags.map(t => (
          <span key={t} style={{
            padding: '3px 8px', borderRadius: 5,
            background: `${color}10`, border: `1px solid ${color}25`,
            fontSize: 10, fontWeight: 600, color,
            fontFamily: 'Inter, sans-serif',
          }}>
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────── */
export default function FreelancePage() {
  const { ref: r1, inView: v1 } = useInView({ threshold: 0.05, triggerOnce: true });
  const { ref: r2, inView: v2 } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <div className="min-h-screen" style={{ background: '#0e0e0e' }}>
      <Navbar />

      {/* ── Hero Banner ── */}
      <section style={{
        paddingTop: 120, paddingBottom: 64,
        textAlign: 'center',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(206,254,8,0.06) 0%, transparent 60%)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="badge mb-5">Business Work</span>
          <h1 style={{
            fontFamily: 'Unbounded, sans-serif',
            fontSize: 'clamp(1.8rem,5vw,3.2rem)',
            fontWeight: 800, color: '#fff',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            My Freelance &{' '}
            <span style={{
              background: 'linear-gradient(135deg,#cefe08,#a8cc00)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Business Work
            </span>
          </h1>
          <p style={{
            color: '#555', fontSize: 15,
            maxWidth: 560, margin: '0 auto',
            fontFamily: 'Inter, sans-serif', lineHeight: 1.8,
          }}>
            Real projects I've built for clients, plus the types of services I offer for future collaborations.
          </p>
        </motion.div>
      </section>

      {/* ── Section 1: Completed Projects ── */}
      <section ref={r1} className="section-padding">

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={v1 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 36 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'rgba(206,254,8,0.1)', border: '1px solid rgba(206,254,8,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CheckCircle2 style={{ width: 16, height: 16, color: '#cefe08' }} />
            </div>
            <h2 style={{
              fontFamily: 'Unbounded, sans-serif',
              fontSize: 'clamp(1.2rem,3vw,1.8rem)',
              fontWeight: 800, color: '#fff', margin: 0,
            }}>
              Completed Projects
            </h2>
          </div>
          <p style={{ color: '#444', fontSize: 13, fontFamily: 'Inter, sans-serif', paddingLeft: 48 }}>
            Real business projects I have built and delivered for clients.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {REAL_PROJECTS.map((p, i) => (
            <ProjectCard key={p._id} project={p} index={i} inView={v1} />
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="section-divider" />

      {/* ── Section 2: Services Offered ── */}
      <section ref={r2} className="section-padding" style={{ paddingTop: 64 }}>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={v2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 36 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'rgba(129,140,248,0.1)', border: '1px solid rgba(129,140,248,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles style={{ width: 16, height: 16, color: '#818cf8' }} />
            </div>
            <h2 style={{
              fontFamily: 'Unbounded, sans-serif',
              fontSize: 'clamp(1.2rem,3vw,1.8rem)',
              fontWeight: 800, color: '#fff', margin: 0,
            }}>
              Services I Offer
            </h2>
          </div>
          <p style={{ color: '#444', fontSize: 13, fontFamily: 'Inter, sans-serif', paddingLeft: 48 }}>
            Types of projects I can build for you — reach out to collaborate!
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 18,
        }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} inView={v2} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={v2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 48 }}
        >
          <p style={{ color: '#444', fontSize: 13, fontFamily: 'Inter, sans-serif', marginBottom: 16 }}>
            Interested in working together?
          </p>
          <a
            href="#contact"
            onClick={() => { window.location.href = '/#contact'; }}
            className="btn-primary"
            style={{ display: 'inline-flex', width: 'fit-content' }}
          >
            <span className="btn-icon">
              <ArrowRight style={{ width: 14, height: 14 }} />
            </span>
            Get In Touch
          </a>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
