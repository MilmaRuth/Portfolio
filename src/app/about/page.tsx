import type { Metadata } from "next";
import AboutContent from "@/components/sections/AboutContent";

export const metadata: Metadata = {
  title: "Sobre mim — Milma Ribeiro",
  description:
    "Estudante de Engenharia Informática no ISPTEC, focada em desenvolvimento web frontend com estética, usabilidade e desempenho.",
};

export default function AboutPage() {
  return <AboutContent />;
}
