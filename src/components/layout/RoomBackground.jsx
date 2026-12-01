import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'
import LampHotspot from './LampHotspot'

// Must match the `duration-1000` Tailwind class used below.
const FADE_MS = 1000

// Lamp position inside the video, as a percentage of the stage. Tune it with `?hotspot`.
const LAMP = { left: '72%', top: '46%', size: '9%' }

function Loop({ videoRef, src, poster, visible }) {
  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden="true"
      className={`absolute inset-0 size-full object-cover [image-rendering:pixelated] transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}

export default function RoomBackground() {
  const { isNight } = useTheme()
  const dayRef = useRef(null)
  const nightRef = useRef(null)

  useEffect(() => {
    const day = dayRef.current
    const night = nightRef.current
    if (!day || !night) return

    // With "reduce motion" only the static poster is shown and nothing plays.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      day.pause()
      night.pause()
      return
    }

    const incoming = isNight ? night : day
    const outgoing = isNight ? day : night

    // Keep both loops on the same frame so the window does not jump during the fade.
    try {
      incoming.currentTime = outgoing.currentTime
    } catch {
      // Metadata not loaded yet.
    }
    incoming.play().catch(() => {})

    // Once the fade ends, pause the hidden video to save CPU and battery.
    const id = setTimeout(() => outgoing.pause(), FADE_MS)
    return () => clearTimeout(id)
  }, [isNight])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0d1020]">
      {/*
        A 16:9 stage that emulates `object-cover` with a real size, so the video and
        the lamp hotspot share exactly the same coordinate system.
        If the videos are not 16:9, change `aspect-video` and 177.78 (= 100 * 16/9).
      */}
      <div className="absolute left-1/2 top-1/2 aspect-video w-[max(100vw,177.78dvh)] -translate-x-1/2 -translate-y-1/2">
        <Loop
          videoRef={dayRef}
          src="/videos/day-loop.mp4"
          poster="/videos/day-poster.webp"
          visible={!isNight}
        />
        <Loop
          videoRef={nightRef}
          src="/videos/night-loop.mp4"
          poster="/videos/night-poster.webp"
          visible={isNight}
        />
        <LampHotspot {...LAMP} />
      </div>

      {/* Side vignette: keeps panel contrast without covering the window in the center */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/35 via-transparent to-transparent" />
    </div>
  )
}
