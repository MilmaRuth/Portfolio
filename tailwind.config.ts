import type { Config } from "tailwindcss";

/**
 * DESIGN SYSTEM — "Milma R." (coffee / mocha)
 * Cores extraídas diretamente do wireframe do Figma.
 * Cada token tem um papel semântico fixo — não usar hex soltos nos componentes.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // superfícies
        bg: "#FFFFFF", // superfície principal / cartões
        canvas: "#F7F5F2", // moldura externa / fundo subtil
        cream: "#F3EDE5", // preenchimentos suaves, trilhos de barra
        sand: "#D8C8B8", // anéis, bordas, divisórias

        // tinta / texto
        ink: "#2E2A26", // corpo de texto principal
        mocha: "#7E6B5A", // texto secundário / silenciado

        // castanhos de marca
        espresso: "#3D2414", // logótipo "Milma", títulos fortes
        coffee: "#5C3A1E", // botões / cor primária de ação
        bronze: "#8A6A3F", // subtítulos de destaque
        caramel: "#A87C4F", // acentos, logótipo "R.", realces
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // escala tipográfica intencional
        eyebrow: ["0.875rem", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "600" }],
        "display-sm": ["2rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        display: ["2.75rem", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        content: "1140px",
      },
      borderRadius: {
        btn: "8px",
        card: "16px",
      },
      boxShadow: {
        soft: "0 18px 48px -24px rgba(61, 36, 20, 0.28)",
        ring: "0 0 0 1px #D8C8B8",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "ring-in": {
          "0%": { opacity: "0", transform: "scale(0.94)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.8s ease both",
        "ring-in": "ring-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
