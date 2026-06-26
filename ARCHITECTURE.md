# Arquitetura & Design System — Milma R.

## 1. Arquitetura frontend

### Princípios

- **App Router (Next.js 14)** com Server Components por omissão. Só são `"use client"` os componentes que precisam de interatividade: `Navbar` (menu/estado ativo), `ContactForm` (estado do formulário) e `Reveal` (IntersectionObserver). Tudo o resto renderiza no servidor → HTML mais leve e melhor SEO.
- **Camadas separadas**: conteúdo (`lib/content.ts`) ↔ apresentação (`components`) ↔ rotas (`app`). A cópia nunca está embebida nos componentes, o que facilita revisões de texto e futura i18n.
- **Composição por níveis**:
  - `ui/` — átomos reutilizáveis e sem conhecimento de domínio (Button, FramedPortrait, SkillBar, SectionHeading, Reveal).
  - `sections/` — blocos de página que combinam átomos + conteúdo (Hero, AboutContent, SkillsContent, ContactContent).
  - `layout/` — moldura partilhada (Navbar, Footer, Logo).
  - `app/*/page.tsx` — finas; só montam a secção e definem `metadata`.

### Fluxo de dados

```
lib/content.ts  ──►  sections/*  ──►  app/*/page.tsx  ──►  app/layout.tsx
   (cópia PT)        (composição)      (rota + SEO)         (navbar/footer/fontes)
```

Não há estado global nem data-fetching: é um site de conteúdo estático, por isso o conteúdo é importado diretamente. Quando o formulário for ligado a um backend, entra uma rota `app/api/contact/route.ts` (Server Action ou Route Handler) — único ponto que precisa de servidor.

### Decisões

| Decisão | Porquê |
| --- | --- |
| Tokens no `tailwind.config.ts` **e** CSS vars no `globals.css` | Tailwind para os componentes; CSS vars para CSS pontual e `::selection`/foco. Uma só fonte de verdade. |
| `next/font` (Poppins + Inter) | Sem FOUT, auto-host, sem pedidos externos em runtime. |
| `next/image` no retrato | Otimização e `priority` para o LCP. |
| `Reveal` com IntersectionObserver | Animação subtil sem bibliotecas; respeita `prefers-reduced-motion`. |

## 2. Design system

Paleta **café / mocha**, amostrada diretamente do wireframe.

### Cores (papel semântico fixo)

| Token | Hex | Uso |
| --- | --- | --- |
| `bg` | `#FFFFFF` | superfície principal / cartões |
| `canvas` | `#F7F5F2` | moldura externa da "página" |
| `cream` | `#F3EDE5` | preenchimentos suaves, trilho das barras |
| `sand` | `#D8C8B8` | anéis, bordas, divisórias |
| `ink` | `#2E2A26` | texto de corpo principal |
| `mocha` | `#7E6B5A` | texto secundário / silenciado |
| `espresso` | `#3D2414` | logótipo "Milma", títulos fortes |
| `coffee` | `#5C3A1E` | **botões / ação primária** |
| `bronze` | `#8A6A3F` | subtítulos de destaque |
| `caramel` | `#A87C4F` | acentos, "R." do logótipo, realces, links |

### Tipografia

- **Display — Poppins** (500/600/700): logótipo, títulos. Geométrica, acompanha o desenho do "Milma R.".
- **Body — Inter** (400/500/600): parágrafos e UI.
- Escala: `eyebrow` · `display-sm (2rem)` · `display (2.75rem)` · `display-lg (3.5rem)`, com `letter-spacing` negativo nos títulos grandes.

### Espaçamento & forma

- Largura de conteúdo: `max-w-content` = **1140px**, centrada sobre o `canvas` (replica a "página" branca flutuante do wireframe).
- Raios: `btn` 8px · `card` 16px. Sombra `soft` quente para botões e profundidade discreta.

### Elemento-assinatura

O **retrato circular com duplo anel** (`FramedPortrait`): anel `sand` → folga `cream` → foto. É o motivo visual repetido na Home e no Sobre mim, com composição espelhada (texto-esquerda/foto-direita ↔ foto-esquerda/texto-direita).

### Acessibilidade (chão de qualidade)

- Foco visível (`outline` caramelo) em todos os elementos interativos.
- `prefers-reduced-motion` neutraliza animações.
- Navbar mobile com `aria-expanded`; barras de skill com `role="progressbar"` e `aria-valuenow`.
- Contraste de texto sobre branco dentro de AA (`ink`/`mocha`/`espresso`).

## 3. Páginas completadas (estavam em branco)

Ambas seguem a mesma gramática visual — cabeçalho com acento `caramel`, muito espaço, cartões `sand`/`cream`:

- **Skills** — intro curta + dois cartões (`Desenvolvimento`, `Design & Ferramentas`) com barras de competência (trilho `cream`, preenchimento `bronze→caramel`). As tecnologias derivam do texto do Sobre mim (HTML5, CSS3, JavaScript, Tailwind, Git) acrescidas de React/Next.js/Figma.
- **Contacta-me** — coluna de informação (email, localização, instituição, redes) + formulário (Nome, Email, Assunto, Mensagem) com o botão `Enviar mensagem` no mesmo estilo `coffee`.
