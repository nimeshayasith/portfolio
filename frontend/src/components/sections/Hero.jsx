import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  Github, Linkedin, Youtube, Instagram, Facebook,
  ArrowRight, Mail, FolderGit2, Cpu, Award,
} from 'lucide-react';
import myPhoto from '../../assets/my.jpeg';
import myVideo from '../../assets/myvideo1.mp4';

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

const staggerLeft  = { hidden: {}, show: { transition: { staggerChildren: 0.10, delayChildren: 0.1 } } };
const staggerRight = { hidden: {}, show: { transition: { staggerChildren: 0.13, delayChildren: 0.4 } } };

export default function Hero() {
  const roles = ['Backend Developer', 'DevOps Engineer', 'Cloud Architect', 'Full-Stack Dev'];
  const typed = useTypewriter(roles);

  /* ─── Video hover state ─── */
  const [showVideo, setShowVideo] = useState(false);
  const videoRef  = useRef(null);
  const timerRef  = useRef(null);

  const handlePhotoEnter = () => {
    if (showVideo) return;
    setShowVideo(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
    // auto-stop after 30 s
    timerRef.current = setTimeout(() => {
      stopVideo();
    }, 30000);
  };

  const stopVideo = () => {
    clearTimeout(timerRef.current);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setShowVideo(false);
  };

  // clean up timer on unmount
  useEffect(() => () => clearTimeout(timerRef.current), []);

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
      <style>{`
        @keyframes cpPulse { 0%,100%{ opacity:1 } 50%{ opacity:0.35 } }
        @keyframes cpBlink { 0%,100%{ opacity:1 } 50%{ opacity:0   } }

        .cp-media-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          transition: opacity 0.6s ease;
        }
        .cp-media-layer.cp-photo  { object-fit: cover; object-position: top center; }
        .cp-media-layer.cp-video  { object-fit: cover; object-position: top center; }

        @media (max-width:900px) {
          .cp-hero-grid { grid-template-columns: 1fr !important; padding-top: 100px !important; }
          .cp-hero-photo-col { min-height: 480px; order: -1; }
          .cp-hero-text-col { padding: 0 0 40px 0 !important; align-items: center; text-align: center; }
          .cp-hero-text-col p { margin-left: auto; margin-right: auto; }
          .cp-hero-text-col .cp-social-wrap { justify-content: center; }
          .cp-hero-stats-col { padding: 0 0 64px 0 !important; flex-direction: row !important; flex-wrap: wrap; justify-content: center; gap: 24px !important; }
        }
        @media (max-width:480px) {
          .cp-hero-photo-col { min-height: 360px; }
        }
      `}</style>

      {/* ══ BACKGROUND ══ */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>

        {/* LEFT edge — nested semi-circles */}
        <div style={{ position:'absolute', top:'50%', left:0, transform:'translateY(-50%)', width:160, height:320, borderRadius:'0 160px 160px 0', background:'#141414' }} />
        <div style={{ position:'absolute', top:'50%', left:0, transform:'translateY(-50%)', width:108, height:216, borderRadius:'0 108px 108px 0', background:'#181818' }} />
        <div style={{ position:'absolute', top:'50%', left:0, transform:'translateY(-50%)', width:62,  height:124, borderRadius:'0 62px 62px 0',   background:'#1b1b1b' }} />

        {/* RIGHT edge — nested semi-circles */}
        <div style={{ position:'absolute', top:'50%', right:0, transform:'translateY(-50%)', width:160, height:320, borderRadius:'160px 0 0 160px', background:'#141414' }} />
        <div style={{ position:'absolute', top:'50%', right:0, transform:'translateY(-50%)', width:108, height:216, borderRadius:'108px 0 0 108px', background:'#181818' }} />
        <div style={{ position:'absolute', top:'50%', right:0, transform:'translateY(-50%)', width:62,  height:124, borderRadius:'62px 0 0 62px',   background:'#1b1b1b' }} />

        {/* Very subtle lime glow centered behind photo */}
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%,-50%)',
          width:500, height:640,
          background:'radial-gradient(ellipse, rgba(206,254,8,0.04) 0%, transparent 65%)',
          filter:'blur(40px)',
        }} />

        {/* Subtle grid */}
        <div style={{
          position:'absolute', inset:0, opacity:0.016,
          backgroundImage:'linear-gradient(rgba(206,254,8,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(206,254,8,0.6) 1px, transparent 1px)',
          backgroundSize:'60px 60px',
        }} />
      </div>

      {/* ══ 3-COLUMN GRID ══ */}
      <div
        className="cp-hero-grid"
        style={{
          flex:1, display:'grid',
          gridTemplateColumns:'2fr 3fr 2fr',
          maxWidth:1280, margin:'0 auto',
          width:'100%', padding:'0 24px',
          position:'relative', zIndex:10,
          paddingTop:72,
        }}
      >

        {/* ═══ LEFT — Text ═══ */}
        <motion.div
          className="cp-hero-text-col"
          variants={staggerLeft} initial="hidden" animate="show"
          style={{ display:'flex', flexDirection:'column', justifyContent:'center', padding:'64px 32px 64px 0' }}
        >
          <motion.p variants={fadeLeft} style={{ color:'#cefe08', fontSize:12, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', fontFamily:'Inter, sans-serif', marginBottom:14 }}>
            Welcome to my Portfolio
          </motion.p>

          <motion.h1 variants={fadeLeft} style={{ fontFamily:'Unbounded, sans-serif', fontSize:'clamp(2rem, 4vw, 3.2rem)', fontWeight:800, lineHeight:1.12, color:'#fff', marginBottom:16 }}>
            Hi, I AM{' '}
            <span style={{ background:'linear-gradient(135deg,#cefe08,#a8cc00)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
              Nimesha
            </span>
            <br />Yasith
          </motion.h1>

          <motion.div variants={fadeLeft} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:18, minHeight:30, fontFamily:'Inter, sans-serif' }}>
            <span style={{ width:3, height:20, background:'#cefe08', borderRadius:2, display:'inline-block', flexShrink:0, animation:'cpPulse 2s ease-in-out infinite' }} />
            <span style={{ fontSize:15, color:'#888', fontWeight:500 }}>
              {typed}
              <span style={{ display:'inline-block', width:2, height:16, background:'#cefe08', marginLeft:2, verticalAlign:'middle', animation:'cpBlink 1s step-end infinite' }} />
            </span>
          </motion.div>

          <motion.p variants={fadeLeft} style={{ color:'#555', fontSize:14, lineHeight:1.8, maxWidth:360, marginBottom:28, fontFamily:'Inter, sans-serif' }}>
            Backend &amp; DevOps Enthusiast building scalable systems,
            automating infrastructure, and exploring the intersection
            of AI/ML and cloud security.
          </motion.p>

          <motion.div variants={fadeLeft} style={{ display:'flex', flexWrap:'wrap', gap:12, marginBottom:28 }}>
            <a href="#contact"
              style={{ display:'inline-flex', alignItems:'center', background:'#cefe08', color:'#111', padding:'6px 20px 6px 8px', borderRadius:30, fontWeight:700, fontSize:15, fontFamily:'Inter, sans-serif', textDecoration:'none', transition:'background 0.3s ease' }}
              onMouseEnter={e => e.currentTarget.style.background='#b8e007'}
              onMouseLeave={e => e.currentTarget.style.background='#cefe08'}
            >
              <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:34, height:34, borderRadius:'50%', background:'#111', marginRight:12, flexShrink:0 }}>
                <Mail style={{ width:15, height:15, color:'#cefe08' }} />
              </span>
              Contact Me
            </a>
            <a href="#projects"
              style={{ display:'inline-flex', alignItems:'center', background:'transparent', color:'#888', padding:'6px 20px 6px 8px', borderRadius:30, fontWeight:600, fontSize:15, fontFamily:'Inter, sans-serif', textDecoration:'none', border:'1px solid rgba(255,255,255,0.12)', transition:'all 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(206,254,8,0.4)'; e.currentTarget.style.color='#cefe08'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; e.currentTarget.style.color='#888'; }}
            >
              <span style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:34, height:34, borderRadius:'50%', background:'#888', marginRight:12, flexShrink:0 }}>
                <ArrowRight style={{ width:15, height:15, color:'#111' }} />
              </span>
              View Projects
            </a>
          </motion.div>

          <motion.div className="cp-social-wrap" variants={fadeLeft} style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                style={{ width:38, height:38, display:'flex', alignItems:'center', justifyContent:'center', borderRadius:10, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', color:'#555', transition:'all 0.2s ease', textDecoration:'none' }}
                onMouseEnter={e => { e.currentTarget.style.background='#cefe08'; e.currentTarget.style.borderColor='#cefe08'; e.currentTarget.style.color='#111'; }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.color='#555'; }}
              >
                <Icon style={{ width:15, height:15 }} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* ═══ CENTER — Photo (raw, no clipping, blends with dark bg) ═══ */}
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
          {/* Photo + Video wrapper */}
          <div
            onMouseEnter={handlePhotoEnter}
            style={{
              position:'absolute',
              bottom:0,
              left:'50%',
              transform:'translateX(-50%)',
              width:460,
              height:'calc(100vh - 80px)',
              maxHeight:680,
              minHeight:420,
              display:'flex',
              alignItems:'flex-end',
              justifyContent:'center',
              zIndex:2,
              cursor: 'pointer',
            }}
          >
            {/* Photo layer */}
            <motion.img
              src={myPhoto}
              alt="Nimesha Yasith"
              className="cp-media-layer cp-photo"
              animate={showVideo ? { y: 0 } : { y: [0, -18, 0] }}
              transition={showVideo ? { duration: 0.3 } : { duration:6, repeat:Infinity, ease:'easeInOut' }}
              style={{
                width:'100%',
                height:'105%',
                display:'block',
                filter:'drop-shadow(0 20px 60px rgba(0,0,0,0.8))',
                opacity: showVideo ? 0 : 1,
                pointerEvents: showVideo ? 'none' : 'auto',
              }}
            />

            {/* Video layer */}
            <video
              ref={videoRef}
              src={myVideo}
              muted
              playsInline
              onEnded={stopVideo}
              className="cp-media-layer cp-video"
              style={{
                width:'100%',
                height:'105%',
                display:'block',
                filter:'drop-shadow(0 20px 60px rgba(0,0,0,0.8))',
                opacity: showVideo ? 1 : 0,
                pointerEvents: showVideo ? 'auto' : 'none',
              }}
            />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity:0, y:20, scale:0.9 }}
            animate={{ opacity:1, y:0, scale:1 }}
            transition={{ duration:0.7, ease:[0.22,1,0.36,1], delay:0.9 }}
            style={{
              position:'absolute', bottom:28, left:'50%',
              transform:'translateX(-50%)',
              zIndex:20,
              display:'flex', alignItems:'center', gap:14,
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
            <div style={{ flexShrink:0 }}>
              <h3 style={{ fontFamily:'Unbounded, sans-serif', fontWeight:800, fontSize:16, color:'#cefe08', margin:0, lineHeight:1.2 }}>
                15+ Projects
              </h3>
              <p style={{ fontFamily:'Inter, sans-serif', fontSize:11, color:'#666', margin:0, marginTop:2 }}>
                Successfully Completed
              </p>
            </div>
            <div style={{ display:'flex', alignItems:'center' }}>
              {[
                { bg:'#6366f1', letter:'R', title:'React' },
                { bg:'#0ea5e9', letter:'D', title:'Docker' },
                { bg:'#10b981', letter:'N', title:'Node' },
                { bg:'#f59e0b', letter:'A', title:'AWS' },
              ].map(({ bg, letter, title }, i) => (
                <div key={title} title={title}
                  style={{ width:32, height:32, borderRadius:'50%', background:bg, border:'2px solid #141414', display:'flex', alignItems:'center', justifyContent:'center', marginLeft: i === 0 ? 0 : -10, fontFamily:'Unbounded, sans-serif', fontWeight:700, fontSize:11, color:'#fff', flexShrink:0, zIndex: 4 - i, position:'relative', transition:'transform 0.2s ease', cursor:'default' }}
                  onMouseEnter={e => e.currentTarget.style.transform='scale(1.2) translateY(-2px)'}
                  onMouseLeave={e => e.currentTarget.style.transform='scale(1) translateY(0)'}
                >
                  {letter}
                </div>
              ))}
              <div style={{ width:32, height:32, borderRadius:'50%', background:'#1a1a1a', border:'2px solid #141414', display:'flex', alignItems:'center', justifyContent:'center', marginLeft:-10, fontFamily:'Inter, sans-serif', fontWeight:700, fontSize:10, color:'#cefe08', flexShrink:0, position:'relative', zIndex:0 }}>
                +8
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ═══ RIGHT — Stats ═══ */}
        <motion.div
          className="cp-hero-stats-col"
          variants={staggerRight} initial="hidden" animate="show"
          style={{ display:'flex', flexDirection:'column', justifyContent:'center', gap:32, padding:'64px 0 64px 40px' }}
        >
          {STATS.map(({ Icon, value, suffix, label, color }) => (
            <motion.div key={label} variants={fadeRight} style={{ display:'flex', alignItems:'center', gap:20 }}>
              <div
                style={{ width:64, height:64, borderRadius:'50%', background:'#1a1a1a', border:`2px solid ${color}35`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.transform='scale(1.12)'; e.currentTarget.style.boxShadow=`0 0 28px ${color}40`; e.currentTarget.style.borderColor=color; }}
                onMouseLeave={e => { e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor=`${color}35`; }}
              >
                <Icon style={{ width:26, height:26, color }} />
              </div>
              <div>
                <div style={{ fontFamily:'Unbounded, sans-serif', fontWeight:800, fontSize:32, lineHeight:1, marginBottom:5 }}>
                  <Counter target={value} suffix={suffix} color={color} />
                </div>
                <div style={{ color:'#555', fontSize:13, fontFamily:'Inter, sans-serif', fontWeight:500 }}>{label}</div>
              </div>
            </motion.div>
          ))}

          <motion.div variants={fadeRight}>
            <div style={{ height:1, background:'linear-gradient(to right,rgba(206,254,8,0.2),transparent)', marginBottom:20 }} />
            <a href="mailto:nimeshayasith@gmail.com"
              style={{ display:'flex', alignItems:'center', gap:8, color:'#444', fontSize:12, fontFamily:'Inter, sans-serif', textDecoration:'none', transition:'color 0.2s ease' }}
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
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.8, duration:0.8 }}
        style={{ position:'absolute', bottom:24, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:6, zIndex:20 }}
      >
        <span style={{ fontSize:9, color:'#2a2a2a', letterSpacing:'4px', textTransform:'uppercase', fontFamily:'Inter, sans-serif' }}>scroll</span>
        <div style={{ width:1, height:44, background:'linear-gradient(to bottom,#cefe08,transparent)', animation:'cpPulse 2s ease-in-out infinite' }} />
      </motion.div>
    </section>
  );
}
