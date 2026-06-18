# Design Tokens — MC Hariel / SOMD.RR

> Use este arquivo como referência para que o Copilot gere CSS,
> Tailwind classes, styled-components ou qualquer sistema de design
> alinhado à identidade visual do artista.

---

## Cores

```css
:root {
  /* Base */
  --color-bg:           #0D0D0D;   /* Fundo principal — quase preto */
  --color-surface:      #1A1A1A;   /* Cards, seções secundárias */
  --color-border:       #2B2B2B;   /* Divisores sutis */

  /* Tipografia */
  --color-text-primary: #FFFFFF;   /* Texto principal */
  --color-text-muted:   #888888;   /* Texto secundário / labels */

  /* Destaque */
  --color-accent:       #FFFFFF;   /* Branco — listras, bordas de destaque */
  --color-cta:          #FFFFFF;   /* Botão primário */
  --color-cta-text:     #000000;   /* Texto do botão */
}
```

### Tailwind (tailwind.config.js)
```js
colors: {
  'mc-black':   '#0D0D0D',
  'mc-surface': '#1A1A1A',
  'mc-border':  '#2B2B2B',
  'mc-white':   '#FFFFFF',
  'mc-muted':   '#888888',
}
```

---

## Tipografia

```css
/* Display — impacto, grafite, manifesto */
--font-display: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif;
--font-display-weight: 700;
--font-display-transform: uppercase;
--font-display-tracking: 0.02em;

/* Body — leitura limpa */
--font-body: 'Inter', 'DM Sans', system-ui, sans-serif;
--font-body-weight: 400;

/* Labels / Tags */
--font-label: 'Inter', system-ui, sans-serif;
--font-label-weight: 600;
--font-label-transform: uppercase;
--font-label-tracking: 0.12em;
--font-label-size: 0.75rem;
```

### Escala Tipográfica
```css
--text-xs:   0.75rem;   /* 12px — labels, tags */
--text-sm:   0.875rem;  /* 14px — captions */
--text-base: 1rem;      /* 16px — body */
--text-lg:   1.25rem;   /* 20px — subtítulos */
--text-xl:   1.5rem;    /* 24px */
--text-2xl:  2rem;      /* 32px */
--text-3xl:  3rem;      /* 48px */
--text-hero: clamp(4rem, 12vw, 10rem); /* Headlines de impacto */
```

---

## Espaçamento e Layout

```css
--radius:        0px;     /* Zero border-radius — estética dura, urbana */
--radius-sm:     2px;     /* Mínimo aceitável */

--spacing-section: 5rem;  /* Entre seções */
--spacing-content: 2rem;  /* Entre blocos de conteúdo */

--max-width:     1200px;
--max-width-text: 720px;
```

---

## Componentes Padrão

### Botão Primário
```css
.btn-primary {
  background: var(--color-cta);
  color: var(--color-cta-text);
  font-family: var(--font-display);
  font-size: var(--text-lg);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-radius: 0;
  padding: 1rem 2.5rem;
  border: none;
  cursor: pointer;
  transition: opacity 0.15s ease;
}
.btn-primary:hover { opacity: 0.85; }
```

### Tag / Badge
```css
.tag {
  font-family: var(--font-label);
  font-size: var(--text-xs);
  font-weight: var(--font-label-weight);
  text-transform: var(--font-label-transform);
  letter-spacing: var(--font-label-tracking);
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  padding: 0.25rem 0.75rem;
  border-radius: 0;
}
```

### Listras decorativas (referência Corinthians / streetwear)
```css
.stripes {
  background: repeating-linear-gradient(
    90deg,
    #000000 0px,
    #000000 40px,
    #FFFFFF 40px,
    #FFFFFF 50px
  );
  height: 6px;
}
```

---

## Referências Visuais

- Álbum: "A Vida é Freestyle"
- Estética: grafite, concreto, tipografia condensada bold
- Vestuário do artista: branco com listras pretas
- Referência esportiva: Corinthians (preto e branco absoluto)
- Marca: SOMD.RR

---

## Instruções para o Copilot

Ao gerar qualquer componente para este projeto:
1. **Sempre use fundo escuro** (`--color-bg` ou `--color-surface`)
2. **Sem bordas arredondadas** — `border-radius: 0`
3. **Tipografia display em uppercase** e bold
4. **Paleta restrita a preto e branco** — sem cores vibrantes
5. **Textura urbana** quando possível (gradientes sutis, não pastéis)
6. O nome da marca é **SOMD.RR** — respeite a grafia exata
