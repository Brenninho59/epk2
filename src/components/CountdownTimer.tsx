'use client'

import { useState, useEffect } from 'react'

interface TimeLeft {
  dias: number
  horas: number
  minutos: number
  segundos: number
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const calculateTimeLeft = () => {
      const targetDate = new Date('2025-07-04T18:00:00-03:00').getTime()
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
          horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((difference / 1000 / 60) % 60),
          segundos: Math.floor((difference / 1000) % 60),
        })
      } else {
        setTimeLeft({
          dias: 0,
          horas: 0,
          minutos: 0,
          segundos: 0,
        })
      }
    }

    calculateTimeLeft()

    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <section className="w-full py-section bg-mc-surface">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="grid grid-cols-4 gap-4 md:gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-4 md:p-8 bg-mc-bg rounded-none border border-mc-border">
                <div className="h-12 md:h-16 bg-mc-border animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const timeUnits = [
    { label: 'Dias', value: timeLeft.dias },
    { label: 'Horas', value: timeLeft.horas },
    { label: 'Minutos', value: timeLeft.minutos },
    { label: 'Segundos', value: timeLeft.segundos },
  ]

  return (
    <section className="w-full py-section bg-mc-surface">
      <div className="max-w-6xl mx-auto px-4">
        {/* Decorative stripes */}
        <div className="stripes mb-12" />

        {/* Countdown grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {timeUnits.map((unit, index) => (
            <div 
              key={index}
              className="flex flex-col items-center justify-center p-6 md:p-8 bg-mc-bg border border-mc-border hover:border-mc-white transition-colors"
            >
              <div className="text-4xl md:text-6xl font-display font-bold text-mc-white mb-2">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="text-xs md:text-sm uppercase font-body font-semibold text-mc-muted tracking-widest">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        {/* Message */}
        <div className="text-center mt-12">
          <p className="text-lg md:text-xl text-mc-muted uppercase font-body tracking-widest">
            Falta pouco para o show ficar histórico
          </p>
        </div>

        {/* Bottom stripes */}
        <div className="stripes mt-12" />
      </div>
    </section>
  )
}
