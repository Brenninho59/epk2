# Show Spec — 4 de Julho | Neo Química Arena

> Especificação de evento para uso em landing pages, sistemas de ingresso,
> posts automatizados e integrações de marketing.

---

## Dados do Evento

```json
{
  "event": {
    "artist": "MC Hariel",
    "brand": "SOMD.RR",
    "date": "2025-07-04",
    "date_display": "Sábado, 4 de Julho",
    "time": "18:00",
    "timezone": "America/Sao_Paulo",
    "venue": {
      "name": "Neo Química Arena",
      "city": "São Paulo",
      "state": "SP",
      "country": "BR"
    }
  }
}
```

---

## Copy Pronto para UI

```yaml
headline_principal: "MC Hariel na Neo Química Arena"
subheadline: "4 de Julho · 18h · São Paulo"
cta_ingresso: "Garanta seu ingresso"
cta_secundario: "Ver mais shows"
tag_evento: "SOMD.RR"

meta_description: >
  MC Hariel se apresenta na Neo Química Arena em São Paulo.
  Sábado, 4 de julho, a partir das 18h. O funk que nasceu na Zona Norte
  chega ao maior palco.

og_title: "MC Hariel — Neo Química Arena | 4 de Julho"
og_description: >
  Show histórico. SOMD.RR na Neo Química Arena.
  Sábado, 4 de julho, 18h, São Paulo.
```

---

## Identidade Visual do Evento

```yaml
visual:
  paleta: ["#000000", "#FFFFFF"]  # Preto e branco — identidade Corinthians/streetwear
  estilo: "Urbano, grafite, manifesto cultural"
  tipografia: "Bold condensada, uppercase"
  referencias: ["A Vida é Freestyle", "SOMD.RR", "Zona Norte"]
  vestuario_artista: "Branco com listras pretas"
```

---

## Links Oficiais para Integração

```yaml
links:
  youtube: "https://www.youtube.com/c/MCHarieloriginal/videos"
  instagram: "https://www.instagram.com/mchariel/"
  portal_fas: "https://x.com/portalharielmc"
```

---

## Componente de Contagem Regressiva (React — para Copilot completar)

```tsx
// CountdownTimer.tsx
// Props esperadas: targetDate: string (ISO 8601)
// Uso: <CountdownTimer targetDate="2025-07-04T18:00:00-03:00" />
// Estilo: preto e branco, tipografia bold condensada, sem bordas arredondadas
// Copilot: implemente a lógica de countdown com useEffect e useState
```

---

## Estrutura de Página Sugerida (para Copilot gerar)

```
HeroSection
  ├── Background: textura de concreto / grafite (dark)
  ├── Logo SOMD.RR
  ├── Headline: "4 de Julho"
  ├── Subheadline: "Neo Química Arena · 18h"
  └── CTA Button: "Garanta seu ingresso"

CountdownSection
  └── CountdownTimer (dias / horas / minutos / segundos)

ArtistSection
  ├── Foto do MC Hariel
  ├── Bio curta (Zona Norte · Zona Norte · desde 2014)
  └── Links: YouTube, Instagram

FooterSection
  └── SOMD.RR © 2025
```
