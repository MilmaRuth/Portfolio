import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// Display: Poppins (geométrica, combina com o logótipo do wireframe)
const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Body: Inter (neutra e legível)
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Milma Ribeiro — Web Designer & Frontend Developer",
  description:
    "Portfólio de Milma Ribeiro, estudante de Engenharia Informática apaixonada por transformar ideias em interfaces modernas, funcionais e intuitivas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" className={`${display.variable} ${body.variable}`}>
      <body>
        {/* página branca centrada sobre a moldura canvas, como no wireframe */}
        <div className="page-surface flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
