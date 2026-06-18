'use client'

export default function FooterSection() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-mc-surface border-t border-mc-border">
      {/* Top stripe decoration */}
      <div className="stripes" />

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Content grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand section */}
          <div>
            <h3 className="text-2xl font-display font-bold text-mc-white uppercase mb-4">
              SOMD.RR
            </h3>
            <p className="text-sm text-mc-muted font-body leading-relaxed">
              A marca que transforma vivências periféricas em manifesto cultural. O funk que nasceu na Zona Norte chega ao mundo.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-display font-bold text-mc-white uppercase tracking-widest mb-4">
              Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.youtube.com/c/MCHarieloriginal/videos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mc-muted hover:text-mc-white transition-colors text-sm font-body"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/mchariel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mc-muted hover:text-mc-white transition-colors text-sm font-body"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/portalharielmc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mc-muted hover:text-mc-white transition-colors text-sm font-body"
                >
                  Portal Fãs (X)
                </a>
              </li>
            </ul>
          </div>

          {/* Event info */}
          <div>
            <h4 className="text-sm font-display font-bold text-mc-white uppercase tracking-widest mb-4">
              Próximo Show
            </h4>
            <div className="text-sm text-mc-muted font-body space-y-2">
              <p>
                <span className="text-mc-white font-semibold">Data:</span> 4 de Julho, 2025
              </p>
              <p>
                <span className="text-mc-white font-semibold">Horário:</span> 18h
              </p>
              <p>
                <span className="text-mc-white font-semibold">Local:</span> Neo Química Arena, São Paulo
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-mc-border my-12" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-mc-muted uppercase tracking-widest font-body">
            © {currentYear} SOMD.RR — MC Hariel Official
          </p>
          <div className="flex gap-4 text-xs text-mc-muted uppercase tracking-widest font-body">
            <a href="#" className="hover:text-mc-white transition-colors">
              Privacidade
            </a>
            <span>•</span>
            <a href="#" className="hover:text-mc-white transition-colors">
              Termos
            </a>
            <span>•</span>
            <a href="#" className="hover:text-mc-white transition-colors">
              Contato
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stripe decoration */}
      <div className="stripes" />
    </footer>
  )
}
