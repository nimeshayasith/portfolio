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

export function BlogSkeletonCard() {
  return (
    <div className="glass p-5 animate-pulse flex flex-col h-full">
      <div className="w-full h-48 bg-white/5 rounded-xl mb-4" />
      <div className="flex gap-2 mb-3">
        <div className="h-5 w-16 bg-white/5 rounded-full" />
        <div className="h-5 w-16 bg-white/5 rounded-full" />
      </div>
      <div className="h-6 bg-white/5 rounded w-3/4 mb-3" />
      <div className="h-4 bg-white/5 rounded w-full mb-2" />
      <div className="h-4 bg-white/5 rounded w-5/6 mb-4" />
      <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
        <div className="h-4 w-24 bg-white/5 rounded" />
        <div className="h-4 w-20 bg-white/5 rounded" />
      </div>
    </div>
  );
}
