const COLORS = {
  'React': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'React Native': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'Node.js': 'bg-green-500/20 text-green-300 border-green-500/30',
  'Python': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'Docker': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Kubernetes': 'bg-blue-600/20 text-blue-300 border-blue-600/30',
  'MongoDB': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'AWS': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'Java': 'bg-red-500/20 text-red-300 border-red-500/30',
  'TypeScript': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Redis': 'bg-red-600/20 text-red-300 border-red-600/30',
  'default': 'bg-primary-500/20 text-primary-300 border-primary-500/30',
};

export default function TechBadge({ tech }) {
  const color = COLORS[tech] || COLORS.default;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${color}`}>
      {tech}
    </span>
  );
}
