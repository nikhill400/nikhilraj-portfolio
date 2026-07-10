import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript } from 'react-icons/si'

const ORBIT_ICONS = [SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript]

/**
 * The hero's signature element: the MERN stack icons orbiting the
 * profile photo like satellites, tying the visual directly to what
 * this developer builds with — rather than a generic decorative ring.
 */
export default function TechOrbit({ radius = 210 }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 animate-spin-slower"
      style={{ animationDuration: '26s' }}
      aria-hidden
    >
      {ORBIT_ICONS.map((Icon, i) => {
        const angle = (i / ORBIT_ICONS.length) * 2 * Math.PI
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/80 text-gold shadow-gold backdrop-blur-sm"
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            <div className="animate-spin-slower" style={{ animationDirection: 'reverse', animationDuration: '26s' }}>
              <Icon size={18} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
