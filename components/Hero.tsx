'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const wheelRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (wheelRef.current) {
        const scrollY = window.scrollY
        wheelRef.current.style.transform = `rotate(${scrollY * 0.3}deg)`
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#E8392A] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background circles — decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full border border-white/10" />
        <div className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] rounded-full border border-white/10" />
        <div className="absolute bottom-[-20%] left-[-15%] w-[700px] h-[700px] rounded-full border border-white/8" />
      </div>

      {/* Marquee top */}
      <div className="absolute top-24 left-0 right-0 overflow-hidden pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array(8).fill('CIRCUS · DANCE · YOGA · ΤΣΙΡΚΟ · ΧΟΡΟΣ · ΓΙΟΓΚΑ · ').map((text, i) => (
            <span key={i} className="font-mono text-xs text-white/20 tracking-widest mr-8">{text}</span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center">
        {/* Big unicycle wheel — scrolls with page */}
        <div className="relative mb-8">
          <svg
            ref={wheelRef}
            viewBox="0 0 160 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-40 h-auto md:w-52 transition-transform"
            style={{ willChange: 'transform' }}
          >
            {/* Seat post */}
            <line x1="80" y1="2" x2="80" y2="45" stroke="white" strokeWidth="4" strokeLinecap="round"/>
            {/* Seat */}
            <rect x="55" y="2" width="50" height="14" rx="7" fill="white"/>
            {/* Fork */}
            <rect x="74" y="45" width="12" height="28" fill="white"/>
            {/* Wheel outer */}
            <circle cx="80" cy="125" r="60" stroke="white" strokeWidth="5"/>
            {/* Hub */}
            <circle cx="80" cy="125" r="10" stroke="white" strokeWidth="4"/>
            {/* Spokes */}
            {Array.from({ length: 14 }, (_, i) => {
              const angle = (i * 360) / 14
              const rad = (angle * Math.PI) / 180
              return (
                <line
                  key={i}
                  x1={80 + 11 * Math.cos(rad)}
                  y1={125 + 11 * Math.sin(rad)}
                  x2={80 + 57 * Math.cos(rad)}
                  y2={125 + 57 * Math.sin(rad)}
                  stroke="white"
                  strokeWidth="2.5"
                />
              )
            })}
          </svg>
        </div>

        {/* Title */}
        <h1
          className="font-display text-[clamp(4rem,15vw,10rem)] text-white leading-none tracking-wider"
          style={{ textShadow: '0 0 80px rgba(0,0,0,0.15)' }}
        >
          ΜΟΝΟΚΥΚΛΟ
        </h1>

        {/* Subtitle */}
        <div className="flex items-center gap-4 mt-4 mb-10">
          <span className="font-mono text-white/70 text-xs tracking-[0.3em] uppercase">Circus</span>
          <span className="text-white/40">|</span>
          <span className="font-mono text-white/70 text-xs tracking-[0.3em] uppercase">Dance</span>
          <span className="text-white/40">|</span>
          <span className="font-mono text-white/70 text-xs tracking-[0.3em] uppercase">Yoga</span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#classes"
            className="font-mono text-xs tracking-widest uppercase bg-white text-[#E8392A] px-8 py-4 hover:bg-[#FAF6F0] transition-colors duration-300"
          >
            Τα Μαθήματα
          </a>
          <a
            href="#contact"
            className="font-mono text-xs tracking-widest uppercase border border-white/60 text-white px-8 py-4 hover:bg-white/10 transition-colors duration-300"
          >
            Επικοινωνία
          </a>
        </div>
      </div>

      {/* Address strip bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#C42D1E] py-3 px-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8">
        <span className="font-mono text-white/70 text-xs tracking-widest">📍 Αρχελάου 4, Ανάληψη, Θεσσαλονίκη</span>
        <span className="hidden sm:block text-white/30">·</span>
        <span className="font-mono text-white/70 text-xs tracking-widest">📞 2314 032 011</span>
        <span className="hidden sm:block text-white/30">·</span>
        <span className="font-mono text-white/70 text-xs tracking-widest">📱 6936 142 874</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-16 right-8 flex flex-col items-center gap-2 opacity-60">
        <span className="font-mono text-white text-[10px] tracking-widest uppercase rotate-90 origin-center translate-x-6">Scroll</span>
        <div className="w-px h-12 bg-white/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white animate-[scrollLine_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  )
}
