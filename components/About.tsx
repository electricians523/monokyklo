'use client'

import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left — big statement */}
        <div>
          <p className="reveal font-mono text-xs tracking-[0.3em] text-[#E8392A] uppercase mb-6">
            Ποιοι είμαστε
          </p>
          <h2 className="reveal font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-[#1A1A1A] mb-8">
            ΕΝΑ ΜΕΡΟΣ<br />
            <span className="text-[#E8392A]">ΓΙΑ ΟΛΟΥΣ</span>
          </h2>

          {/* Decorative line */}
          <div className="reveal w-16 h-px bg-[#E8392A] mb-8" />

          <p className="reveal font-body text-[#1A1A1A]/70 text-lg leading-relaxed mb-6">
            Το Μονόκυκλο είναι ένας δημιουργικός χώρος στην καρδιά της Ανάληψης στη Θεσσαλονίκη,
            όπου τέχνη, κίνηση και παιχνίδι συναντιούνται. Ιδρύθηκε το 2017 ως μη κερδοσκοπικός
            οργανισμός με όραμα να κάνει τις παραστατικές τέχνες προσβάσιμες σε όλους.
          </p>
          <p className="reveal font-body text-[#1A1A1A]/70 text-lg leading-relaxed">
            Η ομάδα αποτελείται από καλλιτέχνες, παιδαγωγούς, ψυχολόγους και εκπαιδευτές τσίρκο
            — ανθρώπους που μοιράζονται πάθος για τη σωματική έκφραση και τη δημιουργική εκπαίδευση.
          </p>
        </div>

        {/* Right — stats + visual */}
        <div className="reveal relative">
          {/* Big background number */}
          <div
            className="absolute -top-8 -right-4 font-display text-[12rem] leading-none text-[#E8392A]/5 select-none pointer-events-none"
            aria-hidden
          >
            ΜΚ
          </div>

          <div className="relative grid grid-cols-2 gap-px bg-[#1A1A1A]/10">
            {[
              { number: '2017', label: 'Ίδρυση' },
              { number: '3+', label: 'Κατηγορίες τέχνης' },
              { number: '∞', label: 'Ηλικίες & Επίπεδα' },
              { number: '❤', label: 'Με αγάπη & πάθος' },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-[#FAF6F0] p-8 flex flex-col gap-2 hover:bg-[#E8392A] group transition-colors duration-300"
              >
                <span className="font-display text-5xl text-[#E8392A] group-hover:text-white transition-colors duration-300">
                  {stat.number}
                </span>
                <span className="font-mono text-xs tracking-widest text-[#1A1A1A]/50 uppercase group-hover:text-white/70 transition-colors duration-300">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="mt-8 border-l-4 border-[#E8392A] pl-6">
            <p className="font-body italic text-xl text-[#1A1A1A]/60 leading-relaxed">
              «Τσίρκο, χορός και γιόγκα ως εργαλεία σωματικής και ψυχικής ανάπτυξης —
              για μικρούς και μεγάλους.»
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
