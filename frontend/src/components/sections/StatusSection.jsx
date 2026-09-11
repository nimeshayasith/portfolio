import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FolderGit2, Cpu, Award, Briefcase } from 'lucide-react';

/* ─── Stats data ─── */
const STATS = [
  { Icon: FolderGit2, value: 15,  suffix: '+', label: 'Projects Completed',  color: '#cefe08',  delay: 0    },
  { Icon: Cpu,        value: 20,  suffix: '+', label: 'Technologies Used',   color: '#818cf8',  delay: 0.12 },
  { Icon: Award,      value: 10,  suffix: '+', label: 'Certifications',      color: '#22d3ee',  delay: 0.24 },
  { Icon: Briefcase,  value: 2,   suffix: '+', label: 'Business Projects',   color: '#fb923c',  delay: 0.36 },
];

/* ── Animated counter ── */
function Counter({ target, suffix, color }) {
  const [count, setCount] = useState(0);
  const elRef   = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 2000;
        let startTime = null;
        const tick = (ts) => {
          if (!startTime) startTime = ts;
          const p    = Math.min((ts - startTime) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(ease * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (elRef.current) obs.observe(elRef.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={elRef} style={{ color }}>{count}{suffix}</span>;
}

/* ── Pre-defined particles (no Math.random — avoids React SSR issues) ── */
const PARTICLES = [
  { id:1,  x:'5%',  y:'10%', s:4, dur:'9s',  del:'0s',    col:'#cefe08', op:0.7 },
  { id:2,  x:'18%', y:'75%', s:3, dur:'12s', del:'1s',    col:'#818cf8', op:0.6 },
  { id:3,  x:'30%', y:'25%', s:5, dur:'8s',  del:'0.5s',  col:'#22d3ee', op:0.5 },
  { id:4,  x:'45%', y:'60%', s:3, dur:'14s', del:'2s',    col:'#cefe08', op:0.8 },
  { id:5,  x:'55%', y:'15%', s:6, dur:'10s', del:'0.3s',  col:'#fb923c', op:0.5 },
  { id:6,  x:'65%', y:'80%', s:4, dur:'11s', del:'1.5s',  col:'#818cf8', op:0.7 },
  { id:7,  x:'75%', y:'40%', s:3, dur:'13s', del:'0.8s',  col:'#22d3ee', op:0.6 },
  { id:8,  x:'85%', y:'20%', s:5, dur:'9s',  del:'2.5s',  col:'#cefe08', op:0.5 },
  { id:9,  x:'92%', y:'65%', s:3, dur:'15s', del:'0.2s',  col:'#fb923c', op:0.7 },
  { id:10, x:'12%', y:'45%', s:4, dur:'10s', del:'1.2s',  col:'#22d3ee', op:0.6 },
  { id:11, x:'38%', y:'85%', s:6, dur:'12s', del:'0.7s',  col:'#818cf8', op:0.5 },
  { id:12, x:'58%', y:'50%', s:3, dur:'8s',  del:'1.8s',  col:'#cefe08', op:0.8 },
  { id:13, x:'78%', y:'90%', s:4, dur:'11s', del:'0.4s',  col:'#22d3ee', op:0.6 },
  { id:14, x:'22%', y:'5%',  s:5, dur:'13s', del:'2.2s',  col:'#fb923c', op:0.5 },
  { id:15, x:'48%', y:'35%', s:3, dur:'9s',  del:'0.9s',  col:'#818cf8', op:0.7 },
  { id:16, x:'70%', y:'12%', s:6, dur:'14s', del:'1.4s',  col:'#cefe08', op:0.4 },
  { id:17, x:'88%', y:'45%', s:4, dur:'10s', del:'0.6s',  col:'#22d3ee', op:0.6 },
  { id:18, x:'35%', y:'55%', s:3, dur:'12s', del:'1.7s',  col:'#fb923c', op:0.7 },
  { id:19, x:'8%',  y:'88%', s:5, dur:'11s', del:'2.8s',  col:'#818cf8', op:0.5 },
  { id:20, x:'62%', y:'70%', s:4, dur:'8s',  del:'0.1s',  col:'#cefe08', op:0.8 },
];

export default function StatusSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="my-background"
      ref={ref}
      style={{ position: 'relative', overflow: 'hidden', background: '#06060f' }}
    >
      {/* ══ CSS animations ══ */}
      <style>{`
        @keyframes floatA {
          0%   { transform: translate(0px, 0px) scale(1); }
          33%  { transform: translate(18px, -22px) scale(1.2); }
          66%  { transform: translate(-12px, 14px) scale(0.85); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes floatB {
          0%   { transform: translate(0px, 0px); }
          50%  { transform: translate(-20px, -18px); }
          100% { transform: translate(0px, 0px); }
        }
        @keyframes floatC {
          0%   { transform: translate(0px, 0px) rotate(0deg); }
          50%  { transform: translate(14px, 20px) rotate(180deg); }
          100% { transform: translate(0px, 0px) rotate(360deg); }
        }
        @keyframes floatD {
          0%,100% { transform: translate(0, 0); }
          25%     { transform: translate(10px, -15px); }
          75%     { transform: translate(-10px, 10px); }
        }
        @keyframes gradientMove {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes orbPulse {
          0%,100% { opacity: 0.5; transform: scale(1); }
          50%     { opacity: 0.8; transform: scale(1.15); }
        }
        @keyframes gridPan {
          from { background-position: 0 0; }
          to   { background-position: 40px 40px; }
        }
        @keyframes cpCounterFloat {
          0%,100% { transform: translateY(0);   }
          50%     { transform: translateY(-8px); }
        }
        @keyframes cpRingPulse {
          0%,100% { box-shadow: 0 0 0 0   rgba(206,254,8,0);    }
          50%     { box-shadow: 0 0 0 14px rgba(206,254,8,0.08); }
        }
        @keyframes cpZoomIn {
          0%   { opacity:0; transform:scale3d(.3,.3,.3); }
          60%  { opacity:1; transform:scale3d(1.05,1.05,1.05); }
          80%  { transform:scale3d(.97,.97,.97); }
          100% { opacity:1; transform:scale3d(1,1,1); }
        }
        .cp-stat-icon-ring { animation: cpRingPulse 3s ease-in-out infinite; }
        .cp-stat-float     { animation: cpCounterFloat 5s ease-in-out infinite; }
      `}</style>

      {/* ── Layer 1: scrolling dot-grid ── */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(206,254,8,0.25) 1.5px, transparent 1.5px)',
        backgroundSize: '38px 38px',
        animation: 'gridPan 12s linear infinite',
      }} />

      {/* ── Layer 2: big glowing orbs ── */}
      <div style={{
        position: 'absolute', width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(206,254,8,0.14) 0%, transparent 70%)',
        top: '-150px', left: '-100px',
        animation: 'orbPulse 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(129,140,248,0.12) 0%, transparent 70%)',
        bottom: '-120px', right: '-80px',
        animation: 'orbPulse 10s ease-in-out infinite 2s',
      }} />
      <div style={{
        position: 'absolute', width: 350, height: 350, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.10) 0%, transparent 70%)',
        top: '30%', right: '20%',
        animation: 'orbPulse 12s ease-in-out infinite 4s',
      }} />

      {/* ── Layer 3: floating particles ── */}
      {PARTICLES.map((p, i) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.s,
            height: p.s,
            borderRadius: '50%',
            background: p.col,
            opacity: p.op,
            boxShadow: `0 0 ${p.s * 3}px ${p.col}`,
            animation: `float${['A','B','C','D'][i % 4]} ${p.dur} ${p.del} ease-in-out infinite`,
          }}
        />
      ))}

      {/* ── Layer 4: thin dark scrim so text stays readable ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(6,6,15,0.60)',
      }} />

      {/* ── Lime accent lines ── */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:2, zIndex:2,
        background:'linear-gradient(to right, transparent, #cefe08 30%, #cefe08 70%, transparent)' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:2, zIndex:2,
        background:'linear-gradient(to right, transparent, #cefe08 30%, #cefe08 70%, transparent)' }} />

      {/* ── Content ── */}
      <div style={{ position:'relative', zIndex:10, maxWidth:1100, margin:'0 auto', padding:'72px 24px' }}>

        <motion.div
          initial={{ opacity:0, y:-20 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ textAlign:'center', marginBottom:56 }}
        >
          <span className="badge mb-4">At a Glance</span>
          <h2 style={{
            fontFamily:'Unbounded, sans-serif',
            fontSize:'clamp(1.5rem,4vw,2.4rem)',
            fontWeight:800, color:'#fff', marginBottom:10, lineHeight:1.2,
          }}>
            My{' '}
            <span style={{
              background:'linear-gradient(135deg,#cefe08,#a8cc00)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            }}>Background</span>
          </h2>
          <p style={{ color:'#777', fontSize:14, fontFamily:'Inter,sans-serif', maxWidth:480, margin:'0 auto', lineHeight:1.8 }}>
            Numbers that define my journey in software engineering and DevOps.
          </p>
        </motion.div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
          gap:24, alignItems:'stretch',
        }}>
          {STATS.map(({ Icon, value, suffix, label, color, delay }, i) => (
            <motion.div
              key={label}
              initial={{ opacity:0, scale:0.3 }}
              animate={inView ? { opacity:1, scale:1 } : {}}
              transition={{ duration:0.8, delay, ease:[0.215,0.61,0.355,1] }}
              style={{
                background:'rgba(255,255,255,0.05)',
                border:`1px solid ${color}30`,
                borderRadius:20, padding:'36px 24px',
                display:'flex', flexDirection:'column',
                alignItems:'center', gap:16, textAlign:'center',
                backdropFilter:'blur(12px)', WebkitBackdropFilter:'blur(12px)',
                transition:'transform 0.3s ease,border-color 0.3s ease,box-shadow 0.3s ease',
                cursor:'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform='translateY(-6px) scale(1.02)';
                e.currentTarget.style.borderColor=color;
                e.currentTarget.style.boxShadow=`0 20px 50px rgba(0,0,0,0.4),0 0 30px ${color}25`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform='translateY(0) scale(1)';
                e.currentTarget.style.borderColor=`${color}30`;
                e.currentTarget.style.boxShadow='none';
              }}
            >
              <div className="cp-stat-float" style={{ animationDelay:`${i*0.8}s` }}>
                <div className="cp-stat-icon-ring" style={{
                  width:80, height:80, borderRadius:'50%',
                  background:`radial-gradient(circle at 35% 35%,${color}20,${color}08)`,
                  border:`2px solid ${color}40`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  animationDelay:`${i*0.7}s`,
                }}>
                  <Icon style={{ width:32, height:32, color }} />
                </div>
              </div>

              <div style={{
                fontFamily:'Unbounded,sans-serif',
                fontWeight:900,
                fontSize:'clamp(2rem,5vw,3rem)',
                lineHeight:1, letterSpacing:'-0.02em',
              }}>
                <Counter target={value} suffix={suffix} color={color} />
              </div>

              <p style={{ color:'#94a3b8', fontSize:13, fontFamily:'Inter,sans-serif', fontWeight:500, margin:0, lineHeight:1.4 }}>
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
