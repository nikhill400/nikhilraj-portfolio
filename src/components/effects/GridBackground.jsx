/**
 * Static ambient background: moving grid + soft blurred gold orbs.
 * Kept as plain CSS/SVG (no JS animation loop) for performance.
 */
export default function GridBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,158,11,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black 40%, transparent 100%)',
        }}
      />
      <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-gold/20 blur-[120px] animate-float" />
      <div className="absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full bg-gold-soft/10 blur-[130px] animate-float-delay" />
      <div className="absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-gold-deep/10 blur-[110px] animate-float" />
    </div>
  )
}
