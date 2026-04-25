'use client'

import { useEffect, useRef, useState } from 'react'

const classes = [
  {
    id: '01',
    title: 'Τσίρκο',
    titleEn: 'Circus',
    emoji: '🎪',
    color: '#E8392A',
    ages: 'Παιδιά & Ενήλικες',
    description:
      'Ακροβατικές δεξιότητες, ζογκλερικά, ισορροπία και aerial arts. Μαθήματα για όλα τα επίπεδα — από αρχάριους έως προχωρημένους.',
    items: ['Ακροβατική', 'Ζογκλερικά', 'Aerial Silks', 'Ισορροπία', 'Juggling'],
  },
  {
    id: '02',
    title: 'Χορός',
    titleEn: 'Dance',
    emoji: '💃',
    color: '#1A1A1A',
    ages: 'Παιδιά & Ενήλικες',
    description:
      'Σύγχρονος χορός και φυσικό θέατρο που ενισχύουν τη σωματική έκφραση, τη δημιουργικότητα και τη σύνδεση με τον εαυτό.',
    items: ['Σύγχρονος χορός', 'Φυσικό Θέατρο', 'Improvisation', 'Creative Movement', 'Performance'],
  },
  {
    id: '03',
    title: 'Γιόγκα',
    titleEn: 'Yoga',
    emoji: '🧘',
    color: '#7B4F3A',
    ages: 'Ενήλικες',
    description:
      'Πρακτική γιόγκα που εμβαθύνει την αναπνοή, ενισχύει την ευλυγισία και φέρνει ισορροπία μεταξύ σώματος και νου.',
    items: ['Hatha Yoga', 'Yoga Flow', 'Αναπνοή', 'Διαλογισμός', 'Αποκατάσταση'],
  },
  {
    id: '04',
    title: 'Family Circus',
    titleEn: 'Family',
    emoji: '👨‍👩‍👧',
    color: '#E8392A',
    ages: 'Γονείς & Παιδιά 5–12',
    description:
      'Εβδομαδιαίο εργαστήρι για γονείς και παιδιά μαζί. Βασισμένο στη Developmental Movement (Sherborne UK) — ζογκλερικά, ακροβατικά, χορός.',
    items: ['Κάθε Σάββατο', '12:00–13:00', '30€/ζευγάρι', 'Ηλικίες 5–12', 'Με τον γονέα'],
  },
]

export default function Classes() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeCard, setActiveCard] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="classes" ref={sectionRef} className="py-32 px-6 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20">
          <p className="reveal font-mono text-xs tracking-[0.3em] text-[#E8392A] uppercase mb-4">
            Τι προσφέρουμε
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="reveal font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white">
              ΤΑ<br />
              <span className="text-[#E8392A]">ΜΑΘΗΜΑΤΑ</span>
            </h2>
            <p className="reveal font-body text-white/50 text-lg max-w-xs leading-relaxed">
              Για όλες τις ηλικίες, όλα τα επίπεδα και κάθε ψυχοσύνθεση.
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
          {classes.map((cls, i) => (
            <div
              key={cls.id}
              className="reveal group relative bg-[#1A1A1A] p-10 cursor-pointer overflow-hidden transition-colors duration-500 hover:bg-[#E8392A]"
              onMouseEnter={() => setActiveCard(i)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Big number background */}
              <span
                className="absolute top-4 right-6 font-display text-[8rem] leading-none text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none"
                aria-hidden
              >
                {cls.id}
              </span>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-4xl">{cls.emoji}</span>
                  <span className="font-mono text-xs tracking-widest text-white/30 group-hover:text-white/50 uppercase transition-colors">
                    {cls.ages}
                  </span>
                </div>

                <h3 className="font-display text-5xl text-white mb-1 group-hover:text-white transition-colors">
                  {cls.title}
                </h3>
                <p className="font-mono text-xs tracking-widest text-[#E8392A] group-hover:text-white/60 uppercase mb-6 transition-colors">
                  {cls.titleEn}
                </p>

                <p className="font-body text-white/60 group-hover:text-white/80 text-base leading-relaxed mb-8 transition-colors">
                  {cls.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {cls.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[10px] tracking-wider uppercase px-3 py-1 border border-white/20 group-hover:border-white/40 text-white/50 group-hover:text-white/70 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="reveal mt-12 text-center">
          <p className="font-body text-white/30 text-base">
            Δωρεάν δοκιμαστικό μάθημα για νέους μαθητές —{' '}
            <a href="#contact" className="text-[#E8392A] hover:text-white transition-colors underline underline-offset-4">
              επικοινωνήστε μαζί μας
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
