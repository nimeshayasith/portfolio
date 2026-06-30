import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FolderGit2, Cpu, Award, Briefcase } from 'lucide-react';
import statusBg from '../../assets/status.gif';

/* ─── Stats data ─── */
const STATS = [
  { Icon: FolderGit2, value: 15,  suffix: '+', label: 'Projects Completed',  color: '#cefe08',  delay: 0    },
  { Icon: Cpu,        value: 20,  suffix: '+', label: 'Technologies Used',   color: '#818cf8',  delay: 0.12 },
  { Icon: Award,      value: 10,  suffix: '+', label: 'Certifications',      color: '#22d3ee',  delay: 0.24 },
  { Icon: Briefcase,  value: 2,   suffix: '+', label: 'Business Projects',   color: '#fb923c',  delay: 0.36 },
];

/* ── Animated counter (IntersectionObserver — fires once) ── */
function Counter({ target, suffix, color }) {
  const [count, setCount]   = useState(0);
  const elRef               = useRef(null);
  const started             = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 2000;
        let startTime = null;
        const tick = (ts) => {
          if (!startTime) startTime = ts;
          const p   = Math.min((ts - startTime) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3); // ease-out-cubic
          setCount(Math.round(ease * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (elRef.current) obs.observe(elRef.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={elRef} style={{ color }}>
      {count}{suffix}
    </span>
  );
}

export default function StatusSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="my-background"
      ref={ref}
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── status.gif background ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${statusBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          /* Classic Portfolio Pro "zoomIn" feel — subtle scale on mount */
          animation: 'bgZoom 20s ease-in-out infinite alternate',
        }}
      />

      {/* ── Dark scrim (matches classic portfolio's #111 service_section bg) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(10,10,10,0.88) 0%, rgba(14,14,14,0.82) 50%, rgba(10,10,10,0.90) 100%)',
          backdropFilter: 'blur(1.5px)',
          WebkitBackdropFilter: 'blur(1.5px)',
        }}
      />

      {/* ── Lime accent lines (top + bottom) — classic template edge decoration ── */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:'linear-gradient(to right, transparent, #cefe08 30%, #cefe08 70%, transparent)', zIndex:2 }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:3, background:'linear-gradient(to right, transparent, #cefe08 30%, #cefe08 70%, transparent)', zIndex:2 }} />

      {/* ── CSS keyframes injected inline ── */}
      <style>{`
        @keyframes bgZoom {
          from { transform: scale(1);    }
          to   { transform: scale(1.08); }
        }
        @keyframes cpCounterFloat {
          0%,100% { transform: translateY(0);    }
          50%     { transform: translateY(-8px); }
        }
        @keyframes cpRingPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(206,254,8,0); }
          50%     { box-shadow: 0 0 0 14px rgba(206,254,8,0.08); }
        }
        @keyframes cpZoomIn {
          0%   { opacity:0; transform: scale3d(.3,.3,.3); }
          60%  { opacity:1; transform: scale3d(1.05,1.05,1.05); }
          80%  { transform: scale3d(.97,.97,.97); }
          100% { opacity:1; transform: scale3d(1,1,1); }
        }
        @keyframes cpFadeInDown {
          from { opacity:0; transform:translateY(-20px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .cp-stat-card {
          animation: cpZoomIn 0.8s cubic-bezier(0.215,0.61,0.355,1) both;
        }
        .cp-stat-icon-ring {
          animation: cpRingPulse 3s ease-in-out infinite;
        }
        .cp-stat-float {
          animation: cpCounterFloat 5s ease-in-out infinite;
        }
      `}</style>

      {/* ── Content ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 1100,
          margin: '0 auto',
          padding: '72px 24px',
        }}
      >
        {/* Section heading — classic portfolio sec_main_heading style */}
        <motion.div
          initial={{ opacity:0, y:-20 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ textAlign:'center', marginBottom:56 }}
        >
          <span className="badge mb-4">At a Glance</span>
          <h2
            style={{
              fontFamily: 'Unbounded, sans-serif',
              fontSize: 'clamp(1.5rem, 4vw, 2.4rem)',
              fontWeight: 800,
              color: '#fff',
              marginBottom: 10,
              lineHeight: 1.2,
            }}
          >
            My{' '}
            <span style={{
              background: 'linear-gradient(135deg,#cefe08,#a8cc00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Background
            </span>
          </h2>
          <p style={{
            color: '#555',
            fontSize: 14,
            fontFamily: 'Inter, sans-serif',
            maxWidth: 480,
            margin: '0 auto',
            lineHeight: 1.8,
          }}>
            Numbers that define my journey in software engineering and DevOps.
          </p>
        </motion.div>

        {/* ── Four stat cards — classic portfolio "customer-counter" style ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {STATS.map(({ Icon, value, suffix, label, color, delay }, i) => (
            <motion.div
              key={label}
              initial={{ opacity:0, scale:0.3 }}
              animate={inView ? { opacity:1, scale:1 } : {}}
              transition={{
                duration: 0.8,
                delay,
                ease: [0.215, 0.61, 0.355, 1], // bounceIn cubic-bezier
              }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: `1px solid ${color}25`,
                borderRadius: 20,
                padding: '36px 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                textAlign: 'center',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                e.currentTarget.style.borderColor = color;
                e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.4), 0 0 30px ${color}25`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.borderColor = `${color}25`;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Icon circle — Classic Portfolio Pro counter-icon style with pulse ring */}
              <div
                className="cp-stat-float"
                style={{ animationDelay: `${i * 0.8}s` }}
              >
                <div
                  className="cp-stat-icon-ring"
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: `radial-gradient(circle at 35% 35%, ${color}20, ${color}08)`,
                    border: `2px solid ${color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    animationDelay: `${i * 0.7}s`,
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <Icon style={{ width: 32, height: 32, color }} />
                </div>
              </div>

              {/* Counter — huge number */}
              <div
                style={{
                  fontFamily: 'Unbounded, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                }}
              >
                <Counter target={value} suffix={suffix} color={color} />
              </div>

              {/* Thin divider */}
              <div style={{
                width: 40,
                height: 2,
                borderRadius: 1,
                background: `linear-gradient(to right, transparent, ${color}, transparent)`,
              }} />

              {/* Label */}
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 600,
                color: '#666',
                textTransform: 'uppercase',
                letterSpacing: '1.2px',
                margin: 0,
              }}>
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
