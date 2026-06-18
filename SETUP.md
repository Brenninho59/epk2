# Como Rodar o Projeto

## Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

## Instalação

```bash
# Instalar dependências
npm install
```

## Desenvolvimento

```bash
# Rodar servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Build para Produção

```bash
# Build
npm run build

# Rodar em produção
npm start
```

## Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css       # Estilos globais e design tokens
│   ├── layout.tsx        # Layout raiz
│   └── page.tsx          # Página principal
├── components/
│   ├── HeroSection.tsx   # Seção de destaque
│   ├── CountdownTimer.tsx # Timer de contagem regressiva
│   ├── ArtistSection.tsx # Informações do artista
│   └── FooterSection.tsx # Rodapé
└── styles/              # Estilos adicionais (se necessário)
```

## Configuração de Cores e Design

Os design tokens estão definidos em `src/app/globals.css` e em `tailwind.config.ts`:

- **Cores principais:** Preto (#0D0D0D) e Branco (#FFFFFF)
- **Tipografia:** Bebas Neue (display) e Inter (body)
- **Espaçamento:** Seguindo escala 8px (rem-based)
- **Border-radius:** 0px (estética urbana)

## Referências de Especificações

Consulte os arquivos em `specs/` para mais detalhes:
- [Design Tokens](./specs/design-tokens.md)
- [Rider Técnico](./specs/rider-tecnico.md)
- [Show Spec - 4 de Julho](./specs/show-4-julho.md)
