const COLORS = {
  'React':          { bg: 'rgba(6,182,212,0.12)',   text: '#67e8f9', border: 'rgba(6,182,212,0.25)' },
  'React Native':   { bg: 'rgba(6,182,212,0.12)',   text: '#67e8f9', border: 'rgba(6,182,212,0.25)' },
  'Node.js':        { bg: 'rgba(34,197,94,0.12)',   text: '#86efac', border: 'rgba(34,197,94,0.25)' },
  'Python':         { bg: 'rgba(234,179,8,0.12)',   text: '#fde047', border: 'rgba(234,179,8,0.25)' },
  'Docker':         { bg: 'rgba(59,130,246,0.12)',  text: '#93c5fd', border: 'rgba(59,130,246,0.25)' },
  'Kubernetes':     { bg: 'rgba(59,130,246,0.12)',  text: '#93c5fd', border: 'rgba(59,130,246,0.25)' },
  'MongoDB':        { bg: 'rgba(16,185,129,0.12)',  text: '#6ee7b7', border: 'rgba(16,185,129,0.25)' },
  'AWS':            { bg: 'rgba(249,115,22,0.12)',  text: '#fdba74', border: 'rgba(249,115,22,0.25)' },
  'Java':           { bg: 'rgba(239,68,68,0.12)',   text: '#fca5a5', border: 'rgba(239,68,68,0.25)' },
  'TypeScript':     { bg: 'rgba(59,130,246,0.12)',  text: '#93c5fd', border: 'rgba(59,130,246,0.25)' },
  'Redis':          { bg: 'rgba(220,38,38,0.12)',   text: '#fca5a5', border: 'rgba(220,38,38,0.25)' },
  'PostgreSQL':     { bg: 'rgba(99,102,241,0.12)',  text: '#a5b4fc', border: 'rgba(99,102,241,0.25)' },
  'Terraform':      { bg: 'rgba(139,92,246,0.12)',  text: '#c4b5fd', border: 'rgba(139,92,246,0.25)' },
  'GitHub Actions': { bg: 'rgba(255,255,255,0.07)', text: '#d1d5db', border: 'rgba(255,255,255,0.12)' },
  'FastAPI':        { bg: 'rgba(6,182,212,0.12)',   text: '#67e8f9', border: 'rgba(6,182,212,0.25)' },
  'Spring Boot':    { bg: 'rgba(34,197,94,0.12)',   text: '#86efac', border: 'rgba(34,197,94,0.25)' },
  'default':        { bg: 'rgba(206,254,8,0.08)',   text: '#cefe08', border: 'rgba(206,254,8,0.2)' },
};

export default function TechBadge({ tech }) {
  const c = COLORS[tech] || COLORS.default;
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {tech}
    </span>
  );
}
