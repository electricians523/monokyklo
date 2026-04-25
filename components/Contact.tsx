'use client'

import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you'd send to your backend / email service
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6 bg-[#E8392A]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">

        {/* Left — info */}
        <div>
          <p className="reveal font-mono text-xs tracking-[0.3em] text-white/50 uppercase mb-6">
            Επικοινωνία
          </p>
          <h2 className="reveal font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white mb-12">
            ΕΛΑTE<br />ΝΑ ΜΑΣ<br />ΒΡΕΙΤΕ
          </h2>

          <div className="reveal space-y-8">
            {/* Address */}
            <div className="flex gap-5 items-start group">
              <div className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-colors duration-300">
                <span className="text-white group-hover:text-[#E8392A] transition-colors text-sm">📍</span>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-1">Διεύθυνση</p>
                <p className="font-body text-white text-lg">Αρχελάου 4</p>
                <p className="font-body text-white/70">Ανάληψη, Θεσσαλονίκη 54 643</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-5 items-start group">
              <div className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-colors duration-300">
                <span className="text-white group-hover:text-[#E8392A] transition-colors text-sm">📞</span>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-1">Τηλέφωνο</p>
                <a href="tel:+302314032011" className="font-body text-white text-lg hover:text-white/70 transition-colors block">
                  2314 032 011
                </a>
                <a href="tel:+306936142874" className="font-body text-white/70 hover:text-white transition-colors">
                  6936 142 874
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-5 items-start group">
              <div className="w-10 h-10 border border-white/30 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-colors duration-300">
                <span className="text-white group-hover:text-[#E8392A] transition-colors text-sm">📱</span>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-2">Social Media</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/monokyklo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-white/70 hover:text-white tracking-widest uppercase transition-colors border-b border-white/20 hover:border-white pb-0.5"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/monokyklo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-white/70 hover:text-white tracking-widest uppercase transition-colors border-b border-white/20 hover:border-white pb-0.5"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Big decorative text */}
          <div
            className="mt-16 font-display text-[8rem] leading-none text-white/5 select-none pointer-events-none"
            aria-hidden
          >
            MK
          </div>
        </div>

        {/* Right — form */}
        <div className="reveal">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="font-display text-8xl text-white mb-6">✓</div>
              <h3 className="font-display text-4xl text-white mb-4">Ευχαριστούμε!</h3>
              <p className="font-body text-white/70 text-lg">
                Θα επικοινωνήσουμε μαζί σας σύντομα.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/50 uppercase block mb-2">
                    Όνομα *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 px-4 py-3 font-body text-base focus:outline-none focus:border-white transition-colors"
                    placeholder="Το όνομά σας"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-white/50 uppercase block mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 px-4 py-3 font-body text-base focus:outline-none focus:border-white transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-white/50 uppercase block mb-2">
                  Τηλέφωνο
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 px-4 py-3 font-body text-base focus:outline-none focus:border-white transition-colors"
                  placeholder="69x xxx xxxx"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-white/50 uppercase block mb-2">
                  Με ενδιαφέρει
                </label>
                <select
                  name="interest"
                  value={formState.interest}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 font-body text-base focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="text-[#1A1A1A]">Επιλέξτε κατηγορία...</option>
                  <option value="circus" className="text-[#1A1A1A]">Τσίρκο</option>
                  <option value="dance" className="text-[#1A1A1A]">Χορός</option>
                  <option value="yoga" className="text-[#1A1A1A]">Γιόγκα</option>
                  <option value="family" className="text-[#1A1A1A]">Family Circus</option>
                  <option value="other" className="text-[#1A1A1A]">Άλλο</option>
                </select>
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-widest text-white/50 uppercase block mb-2">
                  Μήνυμα
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 px-4 py-3 font-body text-base focus:outline-none focus:border-white transition-colors resize-none"
                  placeholder="Πείτε μας τι σας ενδιαφέρει..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-[#E8392A] font-mono text-xs tracking-widest uppercase py-4 hover:bg-[#FAF6F0] transition-colors duration-300 mt-2"
              >
                Αποστολή →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
