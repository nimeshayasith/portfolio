import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  Github, Linkedin, Youtube, Instagram, Facebook,
  ArrowRight, Mail, FolderGit2, Cpu, Award,
} from 'lucide-react';
import myPhoto from '../../assets/my.jpg';

/* ─── Data ─── */
const SOCIAL = [
  { icon: Github,    href: 'https://github.com/nimeshayasith',     label: 'GitHub' },
  { icon: Linkedin,  href: 'https://linkedin.com/in/nimeshayasith', label: 'LinkedIn' },
  { icon: Youtube,   href: 'https://youtube.com/@nimeshayasith',   label: 'YouTube' },
  { icon: Instagram, href: 'https://instagram.com/nimeshayasith',  label: 'Instagram' },
  { icon: Facebook,  href: 'https://facebook.com/nimeshayasith',   label: 'Facebook' },
];

const STATS = [
  { Icon: FolderGit2, value: 15,  suffix: '+', label: 'Projects',       color: '#cefe08' },
  { Icon: Cpu,        value: 20,  suffix: '+', label: 'Technologies',   color: '#818cf8' },
  { Icon: Award,      value: 10,  suffix: '+', label: 'Certifications', color: '#22d3ee' },
];

/* ─── Typewriter ─── */
function useTypewriter(words, speed = 90, pause = 2200) {
  const [display, setDisplay]   = useState('');
  const [wIdx, setWIdx]         = useState(0);
  const [cIdx, setCIdx]         = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word  = words[wIdx];
    const delay = deleting ? speed / 2 : speed;
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplay(word.slice(0, cIdx + 1));
        if (cIdx + 1 === word.length) setTimeout(() => setDeleting(true), pause);
        else setCIdx(c => c + 1);
      } else {
        setDisplay(word.slice(0, cIdx - 1));
        if (cIdx - 1 === 0) { setDeleting(false); setWIdx(i => (i + 1) % words.length); setCIdx(0); }
        else setCIdx(c => c - 1);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [cIdx, deleting, wIdx, words, speed, pause]);

  return display;
}

/* ─── Counter ─── */
function Counter({ target, suffix, color }) {
  const [count, setCount] = useState(0);
  const ref  = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        let start;
        const dur = 2000;
        const run = (ts) => {
          if (!start) start = ts;
          const p  = Math.min((ts - start) / dur, 1);
          const ep = 1 - Math.pow(1 - p, 3);
          setCount(Math.round(ep * target));
          if (p < 1) requestAnimationFrame(run);
        };
        requestAnimationFrame(run);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref} style={{ color }}>{count}{suffix}</span>;
}

/* ─── Framer variants ─── */
const fadeLeft  = { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } };
const fadeRight = { hidden: { opacity: 0, x:  50 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22,1,0.36,1] } } };
const fadeUp    = { hidden: { opacity: 0, y:  40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22,1,0.36,1] } } };

const staggerLeft = {
  hidden: {},
  show: { transition: { staggerChildren: 0.10, delayChildren: 0.1 } },
};
const staggerRight = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.4 } },
};

export default function Hero() {
  const roles = ['Backend Developer', 'DevOps Engineer', 'Cloud Architect', 'Full-Stack Dev'];
  const typed = useTypewriter(roles);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: '#0e0e0e',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      {/* ══ GLOBAL KEYFRAMES (injected once) ══ */}
      <style>{`
        /* ── Base keyframes ── */
        @keyframes cpFloat   { 0%,100%{ transform:translateY(0) }   50%{ transform:translateY(-16px) } }
        @keyframes cpSpin    { from{ transform:rotate(0deg)   } to{ transform:rotate(360deg)  } }
        @keyframes cpSpinRev { from{ transform:rotate(0deg)   } to{ transform:rotate(-360deg) } }
        @keyframes cpPulse   { 0%,100%{ opacity:1 }  50%{ opacity:0.35 } }
        @keyframes cpBlink   { 0%,100%{ opacity:1 }  50%{ opacity:0   } }
        @keyframes cpBorderGlow {
          0%,100% { border-color:rgba(206,254,8,0.18); box-shadow:0 0 0 rgba(206,254,8,0); }
          50%     { border-color:rgba(206,254,8,0.55); box-shadow:0 0 30px rgba(206,254,8,0.18); }
        }
        @keyframes cpSlideInLeft  { from{ opacity:0; transform:translateX(-50px) } to{ opacity:1; transform:translateX(0) } }
        @keyframes cpSlideInRight { from{ opacity:0; transform:translateX(50px)  } to{ opacity:1; transform:translateX(0) } }
        @keyframes cpFadeUp       { from{ opacity:0; transform:translateY(40px)  } to{ opacity:1; transform:translateY(0) } }

        /* ── Photo zoom-in/out pulse ── */
        @keyframes cpPhotoZoom {
          0%,100% { transform: scale(1);    }
          50%     { transform: scale(1.06); }
        }
        .cp-photo-img {
          animation: cpPhotoZoom 6s ease-in-out infinite;
          transform-origin: top center;
        }

        /* ── Spinning rings — normal direction ── */
        .cp-ring-cw  {
          animation: cpSpin    18s linear infinite;
          transition: animation-direction 0.3s;
        }
        .cp-ring-ccw {
          animation: cpSpinRev 24s linear infinite;
          transition: animation-direction 0.3s;
        }
        .cp-ring-cw2 {
          animation: cpSpin    32s linear infinite;
          transition: animation-direction 0.3s;
        }

        /* ── On hover of wrapper → reverse all rings ── */
        .cp-photo-wrap:hover .cp-ring-cw  { animation-name: cpSpinRev; }
        .cp-photo-wrap:hover .cp-ring-ccw { animation-name: cpSpin;    }
        .cp-photo-wrap:hover .cp-ring-cw2 { animation-name: cpSpinRev; }

        /* ── Outer glowing arch border ── */
        .cp-arch-border {
          animation: cpBorderGlow 3s ease-in-out infinite;
        }

        .hero-animate-left  { animation: cpSlideInLeft  0.8s cubic-bezier(0.22,1,0.36,1) forwards; opacity:0; }
        .hero-animate-right { animation: cpSlideInRight 0.8s cubic-bezier(0.22,1,0.36,1) forwards; opacity:0; }
        .hero-animate-up    { animation: cpFadeUp       0.8s cubic-bezier(0.22,1,0.36,1) forwards; opacity:0; }

        @media (max-width:900px) {
          .cp-hero-grid { grid-template-columns: 1fr !important; padding-top: 100px !important; }
          .cp-hero-photo-col { min-height: 420px; order: -1; }
          .cp-hero-text-col { padding: 0 0 40px 0 !important; align-items: center; text-align: center; }
          .cp-hero-text-col p { margin-left: auto; margin-right: auto; }
          .cp-hero-text-col .cp-social-wrap { justify-content: center; }
          .cp-hero-stats-col { padding: 0 0 64px 0 !important; flex-direction: row !important; flex-wrap: wrap; justify-content: center; gap: 24px !important; }
          .cp-hero-photo-col .cp-photo-wrap { transform: scale(0.85); transform-origin: bottom center; }
          .cp-hero-photo-col > div:nth-child(2), .cp-hero-photo-col > div:nth-child(3) { transform: scale(0.85); transform-origin: bottom center; }
        }
        @media (max-width:480px) {
          .cp-hero-photo-col .cp-photo-wrap, .cp-hero-photo-col > div:nth-child(2), .cp-hero-photo-col > div:nth-child(3) { transform: scale(0.7); }
          .cp-hero-photo-col { min-height: 340px; }
        }
      `}</style>

      {/* ══ BACKGROUND DECORATIONS ══ */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
        {/* Lime blob */}
        <div style={{
          position:'absolute', top:'15%', left:'3%',
          width:500, height:500, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(206,254,8,0.06) 0%, transparent 70%)',
          filter:'blur(60px)',
          animation:'cpFloat 8s ease-in-out infinite',
        }} />
        {/* Purple blob */}
        <div style={{
          position:'absolute', bottom:'10%', right:'5%',
          width:400, height:400, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)',
          filter:'blur(80px)',
          animation:'cpFloat 10s ease-in-out infinite',
          animationDelay:'3s',
        }} />

        {/* Classic Portfolio decorative dark circles (behind photo area) */}
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width:500, height:500, borderRadius:'50%',
          border:'1px solid rgba(255,255,255,0.03)',
          animation:'cpSpin 30s linear infinite',
        }} />
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width:380, height:380, borderRadius:'50%',
          border:'1px solid rgba(255,255,255,0.05)',
          animation:'cpSpinRev 20s linear infinite',
        }} />
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width:260, height:260, borderRadius:'50%',
          background:'rgba(255,255,255,0.015)',
          border:'1px solid rgba(255,255,255,0.06)',
        }} />

        {/* Subtle grid */}
        <div style={{
          position:'absolute', inset:0, opacity:0.022,
          backgroundImage:
            'linear-gradient(rgba(206,254,8,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(206,254,8,0.6) 1px, transparent 1px)',
          backgroundSize:'60px 60px',
        }} />
      </div>

      {/* ══ 3-COLUMN GRID ══ */}
      <div
        className="cp-hero-grid"
        style={{
          flex:1,
          display:'grid',
          gridTemplateColumns:'1fr 1fr 1fr',
          maxWidth:1280,
          margin:'0 auto',
          width:'100%',
          padding:'0 24px',
          position:'relative',
          zIndex:10,
          paddingTop:72,  /* navbar height */
        }}
      >

        {/* ═══ LEFT — Text ═══ */}
        <motion.div
          className="cp-hero-text-col"
          variants={staggerLeft}
          initial="hidden"
          animate="show"
          style={{
            display:'flex', flexDirection:'column',
            justifyContent:'center',
            padding:'64px 32px 64px 0',
          }}
        >
          {/* "Welcome to my portfolio" label */}
          <motion.p
            variants={fadeLeft}
            style={{
              color:'#cefe08', fontSize:12, fontWeight:700,
              letterSpacing:'3px', textTransform:'uppercase',
              fontFamily:'Inter, sans-serif', marginBottom:14,
            }}
          >
            Welcome to my Portfolio
          </motion.p>

          {/* Big heading */}
          <motion.h1
            variants={fadeLeft}
            style={{
              fontFamily:'Unbounded, sans-serif',
              fontSize:'clamp(2rem, 4vw, 3.2rem)',
              fontWeight:800,
              lineHeight:1.12,
              color:'#fff',
              marginBottom:16,
            }}
          >
            Hi, I AM{' '}
            <span style={{
              background:'linear-gradient(135deg,#cefe08,#a8cc00)',
              WebkitBackgroundClip:'text',
              WebkitTextFillColor:'transparent',
              backgroundClip:'text',
            }}>
              Nimesha
            </span>
            <br />Yasith
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            variants={fadeLeft}
            style={{
              display:'flex', alignItems:'center', gap:8,
              marginBottom:18, minHeight:30,
              fontFamily:'Inter, sans-serif',
            }}
          >
            <span style={{
              width:3, height:20, background:'#cefe08',
              borderRadius:2, display:'inline-block', flexShrink:0,
              animation:'cpPulse 2s ease-in-out infinite',
            }} />
            <span style={{ fontSize:15, color:'#888', fontWeight:500 }}>
              {typed}
              <span style={{
                display:'inline-block', width:2, height:16,
                background:'#cefe08', marginLeft:2,
                verticalAlign:'middle',
                animation:'cpBlink 1s step-end infinite',
              }} />
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={fadeLeft}
            style={{
              color:'#555', fontSize:14, lineHeight:1.8,
              maxWidth:360, marginBottom:28,
              fontFamily:'Inter, sans-serif',
            }}
          >
            Backend &amp; DevOps Enthusiast building scalable systems,
            automating infrastructure, and exploring the intersection
            of AI/ML and cloud security.
          </motion.p>

          {/* CTA Buttons — Classic Portfolio pill style */}
          <motion.div variants={fadeLeft} style={{ display:'flex', flexWrap:'wrap', gap:12, marginBottom:28 }}>
            {/* Primary — lime pill with dark circle icon */}
            <a
              href="#contact"
              style={{
                display:'inline-flex', alignItems:'center', gap:0,
                background:'#cefe08', color:'#111',
                padding:'6px 20px 6px 8px',
                borderRadius:30, fontWeight:700, fontSize:15,
                fontFamily:'Inter, sans-serif', textDecoration:'none',
                transition:'background 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background='#b8e007'}
              onMouseLeave={e => e.currentTarget.style.background='#cefe08'}
            >
              <span style={{
                display:'inline-flex', alignItems:'center', justifyContent:'center',
                width:34, height:34, borderRadius:'50%',
                background:'#111', marginRight:12, flexShrink:0,
              }}>
                <Mail style={{ width:15, height:15, color:'#cefe08' }} />
              </span>
              Contact Me
            </a>

            {/* Secondary — View Projects */}
            <a
              href="#projects"
              style={{
                display:'inline-flex', alignItems:'center', gap:0,
                background:'transparent', color:'#888',
                padding:'6px 20px 6px 8px',
                borderRadius:30, fontWeight:600, fontSize:15,
                fontFamily:'Inter, sans-serif', textDecoration:'none',
                border:'1px solid rgba(255,255,255,0.12)',
                transition:'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor='rgba(206,254,8,0.4)';
                e.currentTarget.style.color='#cefe08';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor='rgba(255,255,255,0.12)';
                e.currentTarget.style.color='#888';
              }}
            >
              <span style={{
                display:'inline-flex', alignItems:'center', justifyContent:'center',
                width:34, height:34, borderRadius:'50%',
                background:'#888', marginRight:12, flexShrink:0,
              }}>
                <ArrowRight style={{ width:15, height:15, color:'#111' }} />
              </span>
              View Projects
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div className="cp-social-wrap" variants={fadeLeft} style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                style={{
                  width:38, height:38,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  borderRadius:10,
                  background:'rgba(255,255,255,0.04)',
                  border:'1px solid rgba(255,255,255,0.07)',
                  color:'#555',
                  transition:'all 0.2s ease',
                  textDecoration:'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background='#cefe08';
                  e.currentTarget.style.borderColor='#cefe08';
                  e.currentTarget.style.color='#111';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background='rgba(255,255,255,0.04)';
                  e.currentTarget.style.borderColor='rgba(255,255,255,0.07)';
                  e.currentTarget.style.color='#555';
                }}
              >
                <Icon style={{ width:15, height:15 }} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* ═══ CENTER — Photo (sits in middle, bottom-anchored) ═══ */}
        <motion.div
          className="cp-hero-photo-col"
          initial={{ opacity:0, y:60 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:1, ease:[0.22,1,0.36,1], delay:0.2 }}
          style={{
            position:'relative',
            display:'flex',
            alignItems:'flex-end',
            justifyContent:'center',
            overflow:'visible',
          }}
        >
          {/* ── Hover wrapper that triggers ring direction reversal ── */}
          <div
            className="cp-photo-wrap"
            style={{
              position:'absolute',
              inset:0,
              display:'flex',
              alignItems:'flex-end',
              justifyContent:'center',
            }}
          >
            {/* Outer spinning dashed ring (clockwise) */}
            <div
              className="cp-ring-cw"
              style={{
                position:'absolute',
                bottom:'5%',
                left:'50%',
                marginLeft:-190,
                width:380,
                height:380,
                borderRadius:'50%',
                border:'1px dashed rgba(206,254,8,0.12)',
                pointerEvents:'none',
                zIndex:0,
              }}
            />

            {/* Middle spinning ring (counter-clockwise) */}
            <div
              className="cp-ring-ccw"
              style={{
                position:'absolute',
                bottom:'5%',
                left:'50%',
                marginLeft:-150,
                width:300,
                height:300,
                borderRadius:'50%',
                border:'1px solid rgba(206,254,8,0.15)',
                pointerEvents:'none',
                zIndex:0,
              }}
            />

            {/* Inner dark filled circle (clockwise) */}
            <div
              className="cp-ring-cw2"
              style={{
                position:'absolute',
                bottom:'5%',
                left:'50%',
                marginLeft:-105,
                width:210,
                height:210,
                borderRadius:'50%',
                background:'rgba(255,255,255,0.012)',
                border:'1px solid rgba(255,255,255,0.05)',
                pointerEvents:'none',
                zIndex:0,
              }}
            />

            {/* Glowing arch border ring */}
            <div
              className="cp-arch-border"
              style={{
                position:'absolute',
                bottom:0,
                left:'50%',
                transform:'translateX(-50%)',
                width:320,
                height:'90%',
                borderRadius:'55% 55% 0 0',
                border:'1.5px solid rgba(206,254,8,0.2)',
                pointerEvents:'none',
                zIndex:1,
              }}
            />
          </div>

          {/* Lime tinted bg arch */}
          <div style={{
            position:'absolute',
            bottom:0,
            left:'50%',
            transform:'translateX(-50%)',
            width:280,
            height:'82%',
            borderRadius:'50% 50% 0 0',
            background:'linear-gradient(180deg,rgba(206,254,8,0.06) 0%,rgba(206,254,8,0.02) 100%)',
            zIndex:0,
          }} />

          {/* Actual photo — arch shape, bottom anchored, zoom animation */}
          <div style={{
            position:'relative',
            width:280,
            height:'calc(100% - 20px)',
            maxHeight:520,
            zIndex:2,
            borderRadius:'50% 50% 0 0',
            overflow:'hidden',
            border:'1.5px solid rgba(206,254,8,0.15)',
            borderBottom:'none',
          }}>
            <img
              src={myPhoto}
              alt="Nimesha Yasith"
              className="cp-photo-img"
              style={{
                width:'100%',
                height:'100%',
                objectFit:'cover',
                objectPosition:'top center',
                display:'block',
              }}
            />
            {/* Bottom fade */}
            <div style={{
              position:'absolute', bottom:0, left:0, right:0,
              height:80,
              background:'linear-gradient(to top, #0e0e0e 0%, transparent 100%)',
            }} />
          </div>

          {/* ── Floating customer badge (Classic Portfolio style) ── */}
          <motion.div
            initial={{ opacity:0, y:20, scale:0.9 }}
            animate={{ opacity:1, y:0, scale:1 }}
            transition={{ duration:0.7, ease:[0.22,1,0.36,1], delay:0.9 }}
            style={{
              position:'absolute',
              bottom:28,
              left:'50%',
              transform:'translateX(-50%)',
              zIndex:20,
              display:'flex',
              alignItems:'center',
              gap:14,
              background:'rgba(20,20,20,0.92)',
              backdropFilter:'blur(16px)',
              WebkitBackdropFilter:'blur(16px)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:50,
              padding:'10px 20px 10px 14px',
              boxShadow:'0 8px 32px rgba(0,0,0,0.5)',
              whiteSpace:'nowrap',
            }}
          >
            {/* Text block */}
            <div style={{ flexShrink:0 }}>
              <h3 style={{
                fontFamily:'Unbounded, sans-serif',
                fontWeight:800,
                fontSize:16,
                color:'#cefe08',
                margin:0,
                lineHeight:1.2,
              }}>
                15+ Projects
              </h3>
              <p style={{
                fontFamily:'Inter, sans-serif',
                fontSize:11,
                color:'#666',
                margin:0,
                marginTop:2,
              }}>
                Successfully Completed
              </p>
            </div>

            {/* Overlapping circular avatars (like the template) */}
            <div style={{ display:'flex', alignItems:'center' }}>
              {[
                { bg:'#6366f1', letter:'R', title:'React' },
                { bg:'#0ea5e9', letter:'D', title:'Docker' },
                { bg:'#10b981', letter:'N', title:'Node' },
                { bg:'#f59e0b', letter:'A', title:'AWS' },
              ].map(({ bg, letter, title }, i) => (
                <div
                  key={title}
                  title={title}
                  style={{
                    width:32, height:32,
                    borderRadius:'50%',
                    background:bg,
                    border:'2px solid #141414',
                    display:'flex',
                    alignItems:'center',
                    justifyContent:'center',
                    marginLeft: i === 0 ? 0 : -10,
                    fontFamily:'Unbounded, sans-serif',
                    fontWeight:700,
                    fontSize:11,
                    color:'#fff',
                    flexShrink:0,
                    zIndex: 4 - i,
                    position:'relative',
                    transition:'transform 0.2s ease',
                    cursor:'default',
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform='scale(1.2) translateY(-2px)'}
                  onMouseLeave={e => e.currentTarget.style.transform='scale(1) translateY(0)'}
                >
                  {letter}
                </div>
              ))}
              {/* +more indicator */}
              <div style={{
                width:32, height:32,
                borderRadius:'50%',
                background:'#1a1a1a',
                border:'2px solid #141414',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                marginLeft:-10,
                fontFamily:'Inter, sans-serif',
                fontWeight:700,
                fontSize:10,
                color:'#cefe08',
                flexShrink:0,
                position:'relative',
                zIndex:0,
              }}>
                +8
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ═══ RIGHT — Stats ═══ */}
        <motion.div
          className="cp-hero-stats-col"
          variants={staggerRight}
          initial="hidden"
          animate="show"
          style={{
            display:'flex',
            flexDirection:'column',
            justifyContent:'center',
            gap:32,
            padding:'64px 0 64px 40px',
          }}
        >
          {STATS.map(({ Icon, value, suffix, label, color }, i) => (
            <motion.div
              key={label}
              variants={fadeRight}
              style={{
                display:'flex',
                alignItems:'center',
                gap:20,
              }}
            >
              {/* Dark circular icon — Classic Portfolio style */}
              <div
                style={{
                  width:64, height:64,
                  borderRadius:'50%',
                  background:'#1a1a1a',
                  border:`2px solid ${color}35`,
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center',
                  flexShrink:0,
                  transition:'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform='scale(1.12)';
                  e.currentTarget.style.boxShadow=`0 0 28px ${color}40`;
                  e.currentTarget.style.borderColor=color;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform='scale(1)';
                  e.currentTarget.style.boxShadow='none';
                  e.currentTarget.style.borderColor=`${color}35`;
                }}
              >
                <Icon style={{ width:26, height:26, color }} />
              </div>

              {/* Number + label */}
              <div>
                <div style={{
                  fontFamily:'Unbounded, sans-serif',
                  fontWeight:800,
                  fontSize:32,
                  lineHeight:1,
                  marginBottom:5,
                }}>
                  <Counter target={value} suffix={suffix} color={color} />
                </div>
                <div style={{
                  color:'#555',
                  fontSize:13,
                  fontFamily:'Inter, sans-serif',
                  fontWeight:500,
                }}>
                  {label}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Divider + contact info */}
          <motion.div variants={fadeRight}>
            <div style={{
              height:1,
              background:'linear-gradient(to right,rgba(206,254,8,0.2),transparent)',
              marginBottom:20,
            }} />
            <a
              href="mailto:nimeshayasith@gmail.com"
              style={{
                display:'flex', alignItems:'center', gap:8,
                color:'#444', fontSize:12,
                fontFamily:'Inter, sans-serif',
                textDecoration:'none',
                transition:'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color='#cefe08'}
              onMouseLeave={e => e.currentTarget.style.color='#444'}
            >
              <Mail style={{ width:13, height:13, color:'#cefe08', flexShrink:0 }} />
              nimeshayasith@gmail.com
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ══ Scroll indicator ══ */}
      <motion.div
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay:1.8, duration:0.8 }}
        style={{
          position:'absolute',
          bottom:24,
          left:'50%',
          transform:'translateX(-50%)',
          display:'flex',
          flexDirection:'column',
          alignItems:'center',
          gap:6,
          zIndex:20,
        }}
      >
        <span style={{
          fontSize:9, color:'#2a2a2a',
          letterSpacing:'4px', textTransform:'uppercase',
          fontFamily:'Inter, sans-serif',
        }}>
          scroll
        </span>
        <div style={{
          width:1, height:44,
          background:'linear-gradient(to bottom,#cefe08,transparent)',
          animation:'cpPulse 2s ease-in-out infinite',
        }} />
      </motion.div>
    </section>
  );
}
