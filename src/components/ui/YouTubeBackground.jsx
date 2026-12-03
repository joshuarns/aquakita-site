import { useEffect, useRef, useState } from 'react'
import { loadYouTubeApi } from '@/lib/youtube'

/**
 * Muted, looping YouTube video used as a section background (Elementor "background
 * video"). Plays the [start, end] segment in a loop and covers its parent like
 * `object-fit: cover`. It is skipped on small screens and when the user prefers
 * reduced motion — the poster image behind it is shown instead.
 */
export default function YouTubeBackground({ videoId, start = 0, end, className = '' }) {
  const hostRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmallScreen = window.matchMedia('(max-width: 1024px)').matches
    if (prefersReducedMotion || isSmallScreen || !hostRef.current) return

    let player
    let loopTimer
    let cancelled = false
    // The API replaces its target node with an iframe, so give it a node React doesn't own.
    const container = hostRef.current
    const target = document.createElement('div')
    container.append(target)

    loadYouTubeApi().then((YT) => {
      if (cancelled) return
      player = new YT.Player(target, {
        videoId,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start,
          end,
        },
        events: {
          onReady: (e) => {
            e.target.mute()
            e.target.playVideo()
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) setReady(true)
            if (e.data === YT.PlayerState.ENDED) e.target.seekTo(start)
          },
        },
      })

      // `end` is not always honoured on loop, so enforce the segment manually.
      if (end) {
        loopTimer = setInterval(() => {
          if (player?.getCurrentTime?.() >= end) player.seekTo(start)
        }, 250)
      }
    })

    return () => {
      cancelled = true
      clearInterval(loopTimer)
      player?.destroy?.()
      container.replaceChildren()
    }
  }, [videoId, start, end])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
    >
      {/* 16:9 box that always covers the parent */}
      <div className="absolute top-1/2 left-1/2 aspect-video min-h-full w-[max(100%,177.78vh)] min-w-full -translate-1/2">
        <div ref={hostRef} className="size-full [&>iframe]:size-full" />
      </div>
    </div>
  )
}
