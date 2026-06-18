'use client'

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-mc-bg overflow-hidden flex flex-col items-center justify-center">
      {/* Background texture effect */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #2B2B2B 25%, transparent 25%),
            linear-gradient(-45deg, #2B2B2B 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #2B2B2B 75%),
            linear-gradient(-45deg, transparent 75%, #2B2B2B 75%)
          `,
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 0 20px, 20px -20px, -20px 0px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-2xl">
        {/* SOMD.RR Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-mc-muted text-lg tracking-widest font-display mb-4">SOMD.RR</h1>
          <div className="stripes mx-auto w-32 mb-8" />
        </div>

        {/* Main headline */}
        <h2 className="text-hero font-display font-bold text-mc-white leading-tight mb-6">
          4 de Julho
        </h2>

        {/* Subheadline */}
        <p className="text-2xl md:text-3xl text-mc-muted font-body mb-8 tracking-wide">
          Neo Química Arena · 18h
        </p>

        {/* CTA Button */}
        <button className="btn-primary mb-12 hover:opacity-85 transition-opacity">
          Garanta seu ingresso
        </button>

        {/* Additional info */}
        <div className="pt-8 border-t border-mc-border">
          <p className="text-sm text-mc-muted uppercase tracking-widest font-body">
            São Paulo, SP • Brasil
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 z-10">
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-mc-muted text-xs uppercase tracking-widest mb-2">Scroll</span>
          <svg 
            className="w-5 h-5 text-mc-white" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
