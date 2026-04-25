export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1A1A1A] text-white">

      {/* Top strip — marquee */}
      <div className="overflow-hidden border-b border-white/5 py-4">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array(10).fill('CIRCUS · DANCE · YOGA · ΤΣΙΡΚΟ · ΧΟΡΟΣ · ΓΙΟΓΚΑ · ΜΟΝΟΚΥΚΛΟ · ΘΕΣΣΑΛΟΝΙΚΗ · ').map((text, i) => (
            <span key={i} className="font-mono text-xs text-white/15 tracking-widest mr-6">{text}</span>
          ))}
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <svg viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-auto">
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
            <span className="font-display text-2xl tracking-wider">ΜΟΝΟΚΥΚΛΟ</span>
          </div>
          <p className="font-body text-white/40 text-base leading-relaxed mb-6">
            Σχολή τσίρκο, χορού και γιόγκα στη Θεσσαλονίκη. Για όλες τις ηλικίες, όλα τα επίπεδα.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/monokyklo/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] tracking-widest uppercase text-white/30 hover:text-[#E8392A] transition-colors border-b border-transparent hover:border-[#E8392A] pb-0.5"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/monokyklo/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] tracking-widest uppercase text-white/30 hover:text-[#E8392A] transition-colors border-b border-transparent hover:border-[#E8392A] pb-0.5"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-white/30 uppercase mb-6">Πλοήγηση</p>
          <ul className="space-y-3">
            {[
              { href: '#about', label: 'Σχετικά με εμάς' },
              { href: '#classes', label: 'Τα Μαθήματα' },
              { href: '#schedule', label: 'Εβδομαδιαίο Πρόγραμμα' },
              { href: '#contact', label: 'Επικοινωνία & Εγγραφή' },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-body text-white/50 hover:text-white transition-colors text-base"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <p className="font-mono text-[10px] tracking-widest text-white/30 uppercase mb-6">Στοιχεία επικοινωνίας</p>
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-white/20 uppercase mb-1">Διεύθυνση</p>
              <p className="font-body text-white/60 text-base">Αρχελάου 4, Ανάληψη</p>
              <p className="font-body text-white/40 text-sm">Θεσσαλονίκη 54 643</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-widest text-white/20 uppercase mb-1">Τηλέφωνο</p>
              <a href="tel:+302314032011" className="font-body text-white/60 hover:text-white text-base transition-colors block">
                2314 032 011
              </a>
              <a href="tel:+306936142874" className="font-body text-white/40 hover:text-white text-sm transition-colors block">
                6936 142 874
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-widest text-white/20 uppercase">
            © {year} Μονόκυκλο. Με αγάπη από τη Θεσσαλονίκη.
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] tracking-widest text-white/15 uppercase">
              Circus · Dance · Yoga
            </span>
            <span className="w-1 h-1 rounded-full bg-[#E8392A]" />
          </div>
        </div>
      </div>
    </footer>
  )
}
