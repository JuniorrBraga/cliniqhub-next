import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "CLINIQ — Sua clínica no piloto automático",
  description:
    "Sistema de vendas automatizado exclusivo para clínicas de estética. Site two-step, IA de follow-up, confirmação automática, reputação no Google e dashboard de conversão.",
  keywords:
    "clínica de estética, automação, leads, agendamento, WhatsApp, IA, CRM",
  openGraph: {
    title: "CLINIQ — Sua clínica no piloto automático",
    description:
      "Sistema de vendas automatizado exclusivo para clínicas de estética.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-screen font-[family-name:var(--font-geist)] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
