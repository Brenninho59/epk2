# Quick Start — Desenvolvimento Local

## 1️⃣ Instalação Rápida

```bash
# Clonar/abrir pasta do projeto
cd epk

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Abra **http://localhost:3000** no navegador.

---

## 2️⃣ Estrutura de Componentes

### Criar um novo componente

```tsx
// src/components/MyComponent.tsx
'use client'

export default function MyComponent() {
  return (
    <div className="bg-mc-bg text-mc-white">
      {/* seu código */}
    </div>
  )
}
```

### Importar e usar

```tsx
// src/app/page.tsx
import MyComponent from '@/src/components/MyComponent'

export default function Home() {
  return <MyComponent />
}
```

---

## 3️⃣ Design Tokens Disponíveis (Tailwind)

### Cores
```
bg-mc-bg         → #0D0D0D (fundo principal)
bg-mc-surface    → #1A1A1A (cards)
bg-mc-border     → #2B2B2B (divisores)
text-mc-white    → #FFFFFF
text-mc-muted    → #888888
```

### Tipografia
```
font-display     → Bebas Neue (bold, uppercase)
font-body        → Inter (clean)
text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl, text-hero
```

### Spacing
```
py-section       → 5rem (entre seções)
py-content       → 2rem (entre blocos)
```

### Exemplo de uso
```tsx
<section className="py-section bg-mc-surface">
  <h1 className="text-hero font-display text-mc-white uppercase">
    Meu Título
  </h1>
</section>
```

---

## 4️⃣ Componentes Reutilizáveis

### Button
```tsx
import Button from '@/src/components/Button'

<Button variant="primary" size="md">
  Clique aqui
</Button>

<Button href="https://instagram.com" target="_blank" variant="secondary">
  Instagram
</Button>
```

### Tag / Badge
Use a classe `tag` do CSS global:
```tsx
<span className="tag">SOMD.RR</span>
```

### Stripes (decoração)
```tsx
<div className="stripes" /> {/* 6px de listras preto-branco */}
```

---

## 5️⃣ Variáveis de Ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

(Atualmente não há variáveis obrigatórias, mas você pode adicionar conforme necessário)

---

## 6️⃣ Scripts Disponíveis

```bash
npm run dev       # Desenvolvimento local (hot reload)
npm run build     # Build para produção
npm start         # Rodar build de produção
npm run lint      # Verificar TypeScript/ESLint
```

---

## 7️⃣ Dicas de Desenvolvimento

### Componentes "use client"
Todos os componentes devem ter `'use client'` no topo se usarem hooks (useState, useEffect, etc.):

```tsx
'use client'

import { useState } from 'react'

export default function MyComponent() {
  const [count, setCount] = useState(0)
  return <div>{count}</div>
}
```

### Responsividade
Use prefixos Tailwind para breakpoints:

```tsx
<div className="text-lg md:text-3xl lg:text-5xl">
  Responsivo
</div>
```

### Cores personalizadas
Adicione novas cores em `tailwind.config.ts`:

```ts
colors: {
  'mc-custom': '#FF0000',
}
```

Depois use: `bg-mc-custom`

### Tipografia customizada
Adicione fontes em `next.config.js` (já está configurado para Google Fonts em `layout.tsx`)

---

## 8️⃣ Troubleshooting

### Port 3000 já está em uso
```bash
npm run dev -- -p 3001
```

### Cache não atualiza
```bash
rm -rf .next
npm run dev
```

### Erro de módulo não encontrado
Verifique os caminhos de import — use `@/src/components/...` sempre

---

## 9️⃣ Deploy

### Vercel (recomendado para Next.js)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Outras plataformas
Consulte [Next.js Deployment Guide](https://nextjs.org/docs/deployment)

---

## 🔗 Links Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Design Tokens](./specs/design-tokens.md)
- [Especificações](./specs/show-4-julho.md)

---

**Made with 🎤 for MC Hariel — SOMD.RR**
