import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";

export const metadata: Metadata = {
  title: "Contacta-me — Milma Ribeiro",
  description: "Tens um projeto em mente? Entra em contacto com a Milma.",
};

export default function ContactPage() {
  return <ContactContent />;
}
