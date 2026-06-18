# Arquitetura do Projeto

## Visual da Hierarquia

```
📁 epk/
│
├── 📄 package.json          ← Dependências (Next.js, React, Tailwind)
├── 📄 tsconfig.json         ← TypeScript config
├── 📄 tailwind.config.ts    ← Design tokens
├── 📄 next.config.js        ← Next.js config
├── 📄 postcss.config.js     ← PostCSS config
├── 📄 .eslintrc.json        ← Linter
│
├── .github/
│   └── 📄 copilot-instructions.md  ← Context para IA
│
├── 📁 src/                  ← Código-fonte
│   ├── 📁 app/              ← App root (Next.js App Router)
│   │   ├── 📄 layout.tsx    ← HTML raiz, metadados
│   │   ├── 📄 page.tsx      ← HomePage (/)
│   │   └── 📄 globals.css   ← Estilos globais + design tokens
│   │
│   ├── 📁 components/       ← Componentes React
│   │   ├── 📄 HeroSection.tsx
│   │   ├── 📄 CountdownTimer.tsx
│   │   ├── 📄 ArtistSection.tsx
│   │   ├── 📄 FooterSection.tsx
│   │   ├── 📄 Button.tsx     ← Componente reutilizável
│   │   └── ... (adicione mais)
│   │
│   └── 📁 styles/           ← Estilos adicionais (se necessário)
│
├── 📁 public/               ← Assets estáticos
│   ├── 📄 logo.svg
│   ├── 📄 og-image.jpg     ← Share image
│   └── ... (imagens, ícones, etc)
│
├── 📁 specs/                ← Especificações (read-only referência)
│   ├── 📄 design-tokens.md
│   ├── 📄 rider-tecnico.md
│   └── 📄 show-4-julho.md
│
├── 📄 README.md             ← Documentação principal
├── 📄 SETUP.md              ← Como instalar
├── 📄 QUICKSTART.md         ← Guia rápido de dev
├── 📄 .env.example          ← Variáveis de ambiente (template)
├── 📄 .gitignore            ← Arquivos ignorados do git
└── 📄 copilot-instructions.md ← Contexto para o Copilot

```

---

## Flow de Dados (Componentes)

```
layout.tsx (Root)
    ↓
page.tsx (Home)
    ├── HeroSection
    │   ├── Button (CTA)
    │   └── Scroll Indicator
    │
    ├── CountdownTimer
    │   └── useEffect (atualiza a cada 1s)
    │
    ├── ArtistSection
    │   ├── Bio text
    │   ├── Stats cards
    │   └── Social links (tag elements)
    │
    └── FooterSection
        ├── Links section
        ├── Info section
        └── Copyright
```

---

## Design System Flow

```
globals.css
    ├── CSS Variables (:root)
    │   ├── --color-bg
    │   ├── --color-text-primary
    │   ├── --font-display
    │   └── ... (etc)
    │
    ├── Utility Classes
    │   ├── .btn-primary
    │   ├── .tag
    │   └── .stripes
    │
    └── Tailwind Config
        ├── extend colors
        ├── extend fonts
        ├── extend spacing
        └── extend fontSize
```

Componentes usam **Tailwind classes** que mapeiam para **CSS variables** definidas em `globals.css`.

---

## Instalação de Dependências

```
package.json
    ↓
npm install
    ├── React 18.2
    ├── Next.js 14
    ├── TypeScript 5
    ├── Tailwind CSS 3
    ├── PostCSS
    └── Autoprefixer
```

---

## Build & Deploy Pipeline

```
Development
    npm run dev
    └── http://localhost:3000 (hot reload)

Production
    npm run build
        ↓ (compila TypeScript, otimiza Tailwind)
    .next/ (build artifacts)
        ↓
    npm start
    └── http://localhost:3000 (server production)

Ou Deploy Direto (Vercel)
    git push
        ↓ (auto-deploy)
    vercel.com/dashboard
```

---

## Checklist de Setup

- [ ] `npm install` — Instalar deps
- [ ] `npm run dev` — Verificar hot reload
- [ ] Abrir http://localhost:3000 — Ver site rodando
- [ ] Editar `src/components/HeroSection.tsx` — Testar modificação
- [ ] Adicionar logo/imagem em `public/`
- [ ] Customizar strings em componentes
- [ ] `npm run build` — Testar build
- [ ] Deploy em Vercel ou plataforma escolhida

---

## Variáveis de Ambiente (futura)

```env
# .env.local (gitignored)
NEXT_PUBLIC_EVENT_DATE=2025-07-04T18:00:00-03:00
NEXT_PUBLIC_API_URL=https://api.example.com
```

Use em componentes:
```tsx
const eventDate = process.env.NEXT_PUBLIC_EVENT_DATE
```

---

## TypeScript

- Todos os componentes usam `.tsx`
- Strict mode habilitado em `tsconfig.json`
- Type inference automática
- Props interface para cada componente

Exemplo:
```tsx
interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}
```

---

**Made for MC Hariel — SOMD.RR 🎤**
