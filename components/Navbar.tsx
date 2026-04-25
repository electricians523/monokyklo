'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '#about', label: 'Σχετικά' },
  { href: '#classes', label: 'Μαθήματα' },
  { href: '#schedule', label: 'Πρόγραμμα' },
  { href: '#contact', label: 'Επικοινωνία' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF6F0]/95 backdrop-blur-sm shadow-sm py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8">
            {/* Unicycle wheel SVG */}
            <svg viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <line x1="20" y1="0" x2="20" y2="12" stroke="#E8392A" strokeWidth="2.5" strokeLinecap="round"/>
              <rect x="14" y="1" width="12" height="4" rx="2" fill="#E8392A"/>
              <rect x="18.5" y="12" width="3" height="8" fill="#E8392A"/>
              <circle cx="20" cy="32" r="15" stroke="#E8392A" strokeWidth="2.2"/>
              <circle cx="20" cy="32" r="3" stroke="#E8392A" strokeWidth="1.8"/>
              {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle, i) => {
                const rad = (angle * Math.PI) / 180
                return (
                  <line
                    key={i}
                    x1={20 + 3 * Math.cos(rad)}
                    y1={32 + 3 * Math.sin(rad)}
                    x2={20 + 13 * Math.cos(rad)}
                    y2={32 + 13 * Math.sin(rad)}
                    stroke="#E8392A"
                    strokeWidth="1.2"
                  />
                )
              })}
            </svg>
          </div>
          <span
            className={`font-display text-2xl tracking-wider transition-colors duration-300 ${
              scrolled ? 'text-[#1A1A1A]' : 'text-white'
            } group-hover:text-[#E8392A]`}
          >
            ΜΟΝΟΚΥΚΛΟ
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`font-mono text-xs tracking-widest uppercase transition-colors duration-300 relative group ${
                  scrolled ? 'text-[#1A1A1A]' : 'text-white/90'
                } hover:text-[#E8392A]`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#E8392A] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="font-mono text-xs tracking-widest uppercase bg-[#E8392A] text-white px-5 py-2.5 hover:bg-[#C42D1E] transition-colors duration-300"
            >
              Εγγραφή
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden flex flex-col gap-1.5 p-2 ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-[#1A1A1A]`}
      >
        <ul className="flex flex-col py-6 px-6 gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs tracking-widest uppercase text-white/80 hover:text-[#E8392A] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block font-mono text-xs tracking-widest uppercase bg-[#E8392A] text-white px-5 py-2.5"
            >
              Εγγραφή
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
