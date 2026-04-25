'use client'

import { useEffect, useRef, useState } from 'react'

type ScheduleEntry = {
  time: string
  title: string
  level?: string
  type: 'circus' | 'dance' | 'yoga' | 'family'
}

type DaySchedule = {
  day: string
  dayEn: string
  entries: ScheduleEntry[]
}

const typeColors: Record<string, string> = {
  circus: 'bg-[#E8392A] text-white',
  dance: 'bg-[#1A1A1A] text-white',
  yoga: 'bg-[#7B4F3A] text-white',
  family: 'bg-[#E8392A]/80 text-white',
}

const typeLabels: Record<string, string> = {
  circus: 'Τσίρκο',
  dance: 'Χορός',
  yoga: 'Γιόγκα',
  family: 'Family',
}

const schedule: DaySchedule[] = [
  {
    day: 'Τετάρτη',
    dayEn: 'WED',
    entries: [
      { time: '18:15 – 19:30', title: 'Μονοκυκλάκια', level: '2+ χρόνια εμπειρία', type: 'circus' },
      { time: '19:30 – 21:00', title: 'Σύγχρονος Χορός', level: 'Ενήλικες', type: 'dance' },
    ],
  },
  {
    day: 'Πέμπτη',
    dayEn: 'THU',
    entries: [
      { time: '17:00 – 18:30', title: 'Μονοκυκλάκια', level: '4+ χρόνια εμπειρία', type: 'circus' },
      { time: '18:30 – 20:00', title: 'Yoga Flow', level: 'Ενήλικες', type: 'yoga' },
    ],
  },
  {
    day: 'Παρασκευή',
    dayEn: 'FRI',
    entries: [
      { time: '17:00 – 18:15', title: 'Μονοκυκλάκια', level: '3+ χρόνια εμπειρία', type: 'circus' },
      { time: '18:15 – 19:30', title: 'Ακροβατική', level: 'Όλα τα επίπεδα', type: 'circus' },
    ],
  },
  {
    day: 'Σάββατο',
    dayEn: 'SAT',
    entries: [
      { time: '11:15 – 12:30', title: 'Μονοκυκλάκια', level: '4+ χρόνια εμπειρία', type: 'circus' },
      { time: '12:00 – 13:00', title: 'Family Circus', level: 'Γονείς & Παιδιά 5–12', type: 'family' },
      { time: '17:00 – 18:30', title: 'Χορός & Κίνηση', level: 'Παιδιά', type: 'dance' },
    ],
  },
]

export default function Schedule() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeDay, setActiveDay] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const current = schedule[activeDay]

  return (
    <section id="schedule" ref={sectionRef} className="py-32 px-6 bg-[#F2E8D9]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="reveal font-mono text-xs tracking-[0.3em] text-[#E8392A] uppercase mb-4">
            Εβδομαδιαίο
          </p>
          <h2 className="reveal font-display text-[clamp(3rem,8vw,6rem)] leading-none text-[#1A1A1A]">
            ΠΡΟΓΡΑΜΜΑ
          </h2>
        </div>

        {/* Legend */}
        <div className="reveal flex flex-wrap gap-3 mb-12">
          {Object.entries(typeLabels).map(([key, label]) => (
            <span key={key} className={`font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 ${typeColors[key]}`}>
              {label}
            </span>
          ))}
        </div>

        {/* Day tabs */}
        <div className="reveal flex flex-wrap gap-px mb-1 bg-[#1A1A1A]/10">
          {schedule.map((day, i) => (
            <button
              key={day.day}
              onClick={() => setActiveDay(i)}
              className={`flex-1 min-w-[80px] py-4 px-4 transition-all duration-300 ${
                activeDay === i
                  ? 'bg-[#E8392A] text-white'
                  : 'bg-[#F2E8D9] text-[#1A1A1A]/50 hover:bg-[#1A1A1A]/5'
              }`}
            >
              <div className={`font-display text-2xl ${activeDay === i ? 'text-white' : 'text-[#1A1A1A]'}`}>
                {day.dayEn}
              </div>
              <div className="font-mono text-[10px] tracking-widest uppercase mt-0.5 opacity-70">
                {day.day}
              </div>
            </button>
          ))}
        </div>

        {/* Schedule entries */}
        <div className="bg-white">
          {current.entries.map((entry, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 border-b border-[#1A1A1A]/5 last:border-0 hover:bg-[#FAF6F0] transition-colors duration-200 group"
            >
              {/* Time */}
              <div className="w-full sm:w-44 shrink-0">
                <span className="font-mono text-sm text-[#1A1A1A]/40">{entry.time}</span>
              </div>

              {/* Type badge */}
              <div className="shrink-0">
                <span className={`font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 ${typeColors[entry.type]}`}>
                  {typeLabels[entry.type]}
                </span>
              </div>

              {/* Title */}
              <div className="flex-1">
                <h4 className="font-display text-2xl text-[#1A1A1A] group-hover:text-[#E8392A] transition-colors">
                  {entry.title}
                </h4>
                {entry.level && (
                  <p className="font-mono text-xs text-[#1A1A1A]/40 tracking-wider mt-0.5">
                    {entry.level}
                  </p>
                )}
              </div>

              {/* Arrow */}
              <div className="hidden sm:block text-[#1A1A1A]/20 group-hover:text-[#E8392A] transition-colors text-xl">
                →
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="reveal mt-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
          <p className="font-body text-[#1A1A1A]/50 text-sm italic">
            * Το πρόγραμμα ενδέχεται να αλλάζει. Επικοινωνήστε μαζί μας για επιβεβαίωση.
          </p>
          <a
            href="#contact"
            className="font-mono text-xs tracking-widest uppercase bg-[#E8392A] text-white px-6 py-3 hover:bg-[#C42D1E] transition-colors shrink-0"
          >
            Κλείσε θέση →
          </a>
        </div>

        {/* Pricing note */}
        <div className="reveal mt-12 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#1A1A1A]/10">
          {[
            { label: 'Μηνιαία συνδρομή', value: 'Επικοινωνήστε' },
            { label: 'Τριμηνιαία συνδρομή', value: 'Έκπτωση για οικογένεια' },
            { label: 'Family Circus', value: '30€ / ζευγάρι' },
          ].map((item, i) => (
            <div key={i} className="bg-[#F2E8D9] p-6">
              <p className="font-mono text-[10px] tracking-widest text-[#1A1A1A]/40 uppercase mb-2">{item.label}</p>
              <p className="font-display text-xl text-[#1A1A1A]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
