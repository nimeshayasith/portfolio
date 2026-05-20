export function SkeletonCard() {
  return (
    <div className="glass p-6 animate-pulse">
      <div className="w-full h-48 bg-white/5 rounded-xl mb-4" />
      <div className="h-5 bg-white/5 rounded w-3/4 mb-3" />
      <div className="h-4 bg-white/5 rounded w-full mb-2" />
      <div className="h-4 bg-white/5 rounded w-5/6" />
      <div className="flex gap-2 mt-4">
        {[1, 2, 3].map(i => <div key={i} className="h-6 w-16 bg-white/5 rounded-full" />)}
      </div>
    </div>
  );
}

export function SkeletonLine({ width = 'full' }) {
  return <div className={`h-4 bg-white/5 rounded w-${width} animate-pulse`} />;
}
