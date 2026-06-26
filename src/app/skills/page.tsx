import type { Metadata } from "next";
import SkillsContent from "@/components/sections/SkillsContent";

export const metadata: Metadata = {
  title: "Skills — Milma Ribeiro",
  description:
    "Tecnologias e ferramentas: HTML5, CSS3, JavaScript, React, Next.js, Tailwind CSS, Figma e Git.",
};

export default function SkillsPage() {
  return <SkillsContent />;
}
