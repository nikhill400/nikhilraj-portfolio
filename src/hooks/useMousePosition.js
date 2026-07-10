import { useEffect, useState } from 'react'

// Tracks normalized mouse position (-0.5 to 0.5) relative to a container.
export function useMousePosition(ref) {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const node = ref?.current
    if (!node) return

    const handleMove = (e) => {
      const rect = node.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      setPos({ x, y })
    }
    const handleLeave = () => setPos({ x: 0, y: 0 })

    node.addEventListener('mousemove', handleMove)
    node.addEventListener('mouseleave', handleLeave)
    return () => {
      node.removeEventListener('mousemove', handleMove)
      node.removeEventListener('mouseleave', handleLeave)
    }
  }, [ref])

  return pos
}
