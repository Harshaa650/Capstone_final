import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SuperCursor({ minimal = false }) {

  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isClicking, setIsClicking] = useState(false)
  const [clicks, setClicks] = useState([])
  const cursorRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleClick = (e) => {
      const newClick = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY
      }
      setClicks(prev => [...prev, newClick].slice(-5)) // Keep last 5
      setIsClicking(true)
      setTimeout(() => setIsClicking(false), 150)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleClick)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleClick)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Ghosting Effect (Trailing dots) */}
      {!minimal && [...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ x: position.x - 4, y: position.y - 4 }}
          transition={{
            type: 'spring',
            damping: 25 + i * 5,
            stiffness: 150 - i * 15,
            mass: 0.1 + i * 0.05
          }}
          className="absolute w-2 h-2 rounded-full bg-brand-500"
          style={{
            opacity: 1 - i * 0.15,
            scale: 1 - i * 0.1
          }}
        />
      ))}

      {/* Main Cursor Glow */}
      {!minimal && (
        <motion.div
          animate={{ x: position.x - 150, y: position.y - 150 }}
          transition={{ type: 'tween', ease: 'linear', duration: 0 }}
          className="absolute w-[300px] h-[300px] rounded-full pointer-events-none opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)'
          }}
        />
      )}


      {/* Click Splashes */}
      <AnimatePresence>
        {clicks.map(click => (
          <motion.div
            key={click.id}
            initial={{ opacity: 0.8, scale: 0, x: click.x - 20, y: click.y - 20 }}
            animate={{ opacity: 0, scale: 2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            onAnimationComplete={() => setClicks(prev => prev.filter(c => c.id !== click.id))}
            className="absolute w-10 h-10 border border-brand-400 rounded-full"
          />
        ))}
      </AnimatePresence>

      {/* Main Cursor Dot */}
      {!minimal && (
        <motion.div
          animate={{ 
            x: position.x - 5, 
            y: position.y - 5,
            scale: isClicking ? 0.8 : 1
          }}
          transition={{ type: 'tween', ease: 'linear', duration: 0 }}
          className="absolute w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]"
        />
      )}

    </div>
  )
}
