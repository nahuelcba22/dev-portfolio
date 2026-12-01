import { motion } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'

const MotionButton = motion.button

/**
 * Clickable area over the lamp in the video.
 * `left`, `top` and `size` are percentages of the 16:9 stage, so the area stays
 * glued to the lamp at any screen size.
 * Tip: open the site with `?hotspot` to see the area and tune the values.
 */
export default function LampHotspot({ left, top, size }) {
  const { isNight, toggle } = useTheme()
  const debug = new URLSearchParams(window.location.search).has('hotspot')

  return (
    <MotionButton
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.92 }}
      aria-pressed={isNight}
      aria-label={
        isNight
          ? 'Apagar la lámpara y pasar a modo día'
          : 'Encender la lámpara y pasar a modo noche'
      }
      style={{ left, top, width: size }}
      className={`group absolute aspect-square -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        debug ? 'bg-red-500/40 ring-2 ring-red-500' : ''
      }`}
    >
      {/* Hint glow on mouse hover or keyboard focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(255_180_84/0.55),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
    </MotionButton>
  )
}
