# Milma R. — Portfólio

Portfólio pessoal de **Milma Ribeiro** (Web Designer & Frontend Developer), construído fielmente a partir do wireframe do Figma.

Stack: **Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS**.

## Executar

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm start
```

## Páginas

| Rota        | Página      | Estado                         |
| ----------- | ----------- | ------------------------------ |
| `/`         | Home        | Fiel ao wireframe              |
| `/about`    | Sobre mim   | Fiel ao wireframe              |
| `/skills`   | Skills      | **Completada** (estava branca) |
| `/contact`  | Contacta-me | **Completada** (estava branca) |

## Estrutura

```
src/
├── app/                 # App Router (layout + 4 rotas)
│   ├── layout.tsx       # fontes, navbar, footer, moldura
│   ├── globals.css      # tokens em CSS vars + base
│   ├── page.tsx         # Home
│   ├── about/page.tsx
│   ├── skills/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/          # Navbar, Footer, Logo
│   ├── sections/        # Hero, AboutContent, SkillsContent, ContactContent, ContactForm
│   └── ui/              # Button, FramedPortrait, SectionHeading, SkillBar, Reveal
└── lib/
    └── content.ts       # toda a cópia (PT) e dados num só sítio
```

## Notas

- `public/images/milma.jpg` é um **placeholder** extraído do wireframe — substituir pela foto definitiva.
- `public/cv-milma-ribeiro.pdf` é um placeholder — substituir pelo CV real.
- O formulário de contacto está pronto a ligar a um serviço (Formspree, Resend, ou uma rota `/api/contact`); ver `ContactForm.tsx`.
- O design system vive em `tailwind.config.ts` (tokens) e `globals.css` (CSS vars). Detalhes em `ARCHITECTURE.md`.
