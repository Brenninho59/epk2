# MC Hariel — Landing Page Oficial

Landing page Next.js para o show do MC Hariel na Neo Química Arena — 4 de julho, 2025.

Identidade visual **SOMD.RR**: preto, branco e manifesto cultural urbano.

---

## Estrutura do Projeto

```
mchariel-epk/
├── .github/
│   └── copilot-instructions.md         ← Instruções do Copilot
├── src/
│   ├── app/
│   │   ├── globals.css                 ← Design tokens e estilos globais
│   │   ├── layout.tsx                  ← Layout raiz
│   │   └── page.tsx                    ← Página principal
│   ├── components/
│   │   ├── HeroSection.tsx             ← Seção hero com CTA
│   │   ├── CountdownTimer.tsx          ← Timer do evento
│   │   ├── ArtistSection.tsx           ← Info do artista e links
│   │   └── FooterSection.tsx           ← Rodapé
│   └── styles/
├── public/                             ← Assets estáticos
├── specs/
│   ├── design-tokens.md                ← Tokens CSS/Tailwind
│   ├── rider-tecnico.md                ← Rider técnico do show
│   └── show-4-julho.md                 ← Especificações do evento
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── postcss.config.js
├── SETUP.md                            ← Instruções de setup
└── README.md                           ← Este arquivo
```

---

## Instalação e Setup

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:3000
```

Para mais detalhes, veja [SETUP.md](./SETUP.md).

---

## Componentes

### HeroSection
- Headline principal: "4 de Julho"
- Subheadline: "Neo Química Arena · 18h"
- CTA primário: "Garanta seu ingresso"
- Background texture
- Scroll indicator

### CountdownTimer
- Contagem regressiva: dias, horas, minutos, segundos
- Grid responsivo
- Atualiza em tempo real
- Alvo: 4 de julho de 2025 às 18h

### ArtistSection
- Bio do MC Hariel
- Links sociais (YouTube, Instagram, X)
- Stats (ano, seguidores)
- Marca SOMD.RR em destaque

### FooterSection
- Links oficiais
- Info do próximo show
- Créditos e copyrightLinks sociais

---

## Design System

**Cores:**
- Fundo: `#0D0D0D` (preto profundo)
- Superfície: `#1A1A1A`
- Border: `#2B2B2B`
- Texto: `#FFFFFF` (branco)
- Muted: `#888888`

**Tipografia:**
- Display: Bebas Neue (bold, uppercase, condensada)
- Body: Inter (clean, leitura)
- Sem border-radius (estética urbana)

**Referências:**
- Vestuário: branco com listras pretas
- Marca: **SOMD.RR** (grafia exata)
- Zona Norte, São Paulo
- Identidade Corinthians (preto e branco)

---

## Artista

**MC Hariel** — Zona Norte, São Paulo  
Marca: **SOMD.RR** — Manifesto cultural da periferia  

[YouTube](https://www.youtube.com/c/MCHarieloriginal/videos) · [Instagram](https://www.instagram.com/mchariel/) · [Portal Fãs](https://x.com/portalharielmc)
