/**
 * Fonte única de conteúdo do site.
 * Mantém a cópia separada dos componentes — facilita traduções e edições.
 * Texto de Home e Sobre mim transcrito fielmente do wireframe.
 */

export const site = {
  name: "Milma Ribeiro",
  logo: { first: "Milma", accent: "R." },
  role: "Web Designer & Frontend Developer",
  email: "milma.ribeiro@email.com",
  location: "Luanda, Angola",
  school: "ISPTEC",
  photo: { src: "/images/milma.png", alt: "Retrato de Milma Ribeiro" },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export const home = {
  eyebrow: "Olá",
  titleLead: "Eu sou a",
  titleName: "Milma Ribeiro",
  subtitle: "Web Designer & Frontend Developer",
  body: "Estudante de Engenharia Informática apaixonada por transformar ideias em interfaces modernas, funcionais e intuitivas.",
  cta: { label: "Contacta-me", href: "/contact" },
};

export const about = {
  heading: "Sobre mim",
  subtitle: "Desenvolvendo experiências digitais com criatividade e tecnologia",
  paragraphs: [
    "Sou estudante de Engenharia Informática no ISPTEC, com experiência em desenvolvimento web frontend. Tenho passado por criar interfaces que combinam estética, usabilidade e desempenho.",
    "Acredito que um bom design não deve apenas ser bonito, mas também resolver problemas e proporcionar uma excelente experiência ao utilizador. Estou constantemente a aprender novas tecnologias e a aperfeiçoar as minhas competências para entregar soluções modernas e eficientes.",
    "Atualmente trabalho com HTML5, CSS3, JavaScript, Tailwind CSS e GitHub, desenvolvendo projetos que unem criatividade e funcionalidade.",
  ],
  cta: { label: "Download CV", href: "/cv-milma-ribeiro.pdf" },
};

/* ---- Página a completar: SKILLS ---- */
export const skills = {
  heading: "Skills",
  subtitle: "Ferramentas e tecnologias que uso para dar vida às ideias",
  intro:
    "Combino fundamentos sólidos de frontend com sensibilidade de design para construir interfaces que funcionam tão bem como aparentam.",
  groups: [
    {
      title: "Desenvolvimento",
      items: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 92 },
        { name: "JavaScript", level: 85 },
        { name: "React", level: 80 },
        { name: "Next.js", level: 74 },
        { name: "Tailwind CSS", level: 90 },
      ],
    },
    {
      title: "Design & Ferramentas",
      items: [
        { name: "Figma", level: 88 },
        { name: "UI / UX Design", level: 82 },
        { name: "Design Responsivo", level: 90 },
        { name: "Git & GitHub", level: 85 },
      ],
    },
  ],
};

/* ---- Página a completar: CONTACT ---- */
export const contact = {
  heading: "Contacta-me",
  subtitle: "Tens um projeto em mente? Vamos criar algo juntos.",
  details: [
    { label: "Email", value: "milmaruth14@gmail.com", href: "mailto:milmaruth14@gmail.com" },
    { label: "Localização", value: "Luanda, Angola" },
    { label: "Contacto", value: "+244 927 744 255" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  form: {
    fields: {
      name: { label: "Nome", placeholder: "O teu nome" },
      email: { label: "Email", placeholder: "tu@email.com" },
      subject: { label: "Assunto", placeholder: "Sobre o que falamos?" },
      message: { label: "Mensagem", placeholder: "Escreve a tua mensagem..." },
    },
    submit: "Enviar mensagem",
  },
};

export const footer = {
  tagline: "Web Designer & Frontend Developer",
  copyright: `© ${new Date().getFullYear()} Milma Ribeiro. Feito com café e código.`,
};
