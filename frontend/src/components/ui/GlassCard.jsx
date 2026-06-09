export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`glass ${className}`}
      style={{
        transition: hover ? 'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease' : undefined,
        cursor: hover ? 'pointer' : undefined,
      }}
      onMouseEnter={hover ? e => {
        e.currentTarget.style.borderColor = 'rgba(206,254,8,0.2)';
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4)';
      } : undefined}
      onMouseLeave={hover ? e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      } : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
