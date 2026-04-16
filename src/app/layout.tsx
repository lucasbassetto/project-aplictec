import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aplic Tec Agrotecnologias — Insumos que potencializam sua lavoura",
  description:
    "Fertilizantes foliares, adjuvantes, bioestimulantes e mais. Soluções agrícolas com entrega garantida, suporte técnico e preço competitivo.",
  openGraph: {
    title: "Aplic Tec Agrotecnologias — Insumos que potencializam sua lavoura",
    description:
      "Soluções agrícolas com tecnologia, entrega no prazo e suporte técnico para sua lavoura render mais.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${montserrat.variable} antialiased`}>{children}</body>
    </html>
  );
}
