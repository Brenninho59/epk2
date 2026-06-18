'use client'

export default function ArtistSection() {
  return (
    <section className="w-full py-section bg-mc-bg">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-mc-white uppercase mb-4">
            MC Hariel
          </h2>
          <div className="stripes w-24" />
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Artist image placeholder */}
          <div className="w-full aspect-square bg-mc-surface border-2 border-mc-border flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🎤</div>
              <p className="text-mc-muted uppercase tracking-widest font-body text-sm">
                MC Hariel - SOMD.RR
              </p>
            </div>
          </div>

          {/* Bio and links */}
          <div className="flex flex-col justify-center">
            {/* Bio text */}
            <p className="text-base md:text-lg text-mc-white font-body mb-6 leading-relaxed">
              Um dos maiores nomes do funk nacional. Nascido e criado na Zona Norte de São Paulo, começou a compor aos 11 anos. Suas letras misturam vivência na periferia com aspiração, autenticidade e identidade cultural urbana.
            </p>

            <p className="text-base md:text-lg text-mc-muted font-body mb-8 leading-relaxed">
              <span className="font-semibold text-mc-white">SOMD.RR</span> — transforma vivências periféricas e a linguagem visual da rua em manifesto cultural.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="p-4 bg-mc-surface border border-mc-border">
                <p className="text-3xl font-display font-bold text-mc-white mb-2">2014</p>
                <p className="text-xs uppercase text-mc-muted tracking-widest font-body">
                  Estourou nacionalmente
                </p>
              </div>
              <div className="p-4 bg-mc-surface border border-mc-border">
                <p className="text-3xl font-display font-bold text-mc-white mb-2">1M+</p>
                <p className="text-xs uppercase text-mc-muted tracking-widest font-body">
                  Seguidores combinados
                </p>
              </div>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.youtube.com/c/MCHarieloriginal/videos"
                target="_blank"
                rel="noopener noreferrer"
                className="tag hover:bg-mc-surface hover:border-mc-white transition-colors"
              >
                YouTube
              </a>
              <a
                href="https://www.instagram.com/mchariel/"
                target="_blank"
                rel="noopener noreferrer"
                className="tag hover:bg-mc-surface hover:border-mc-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://x.com/portalharielmc"
                target="_blank"
                rel="noopener noreferrer"
                className="tag hover:bg-mc-surface hover:border-mc-white transition-colors"
              >
                Portal Fãs
              </a>
            </div>
          </div>
        </div>

        {/* Decorative stripes at bottom */}
        <div className="stripes mt-16" />
      </div>
    </section>
  )
}
