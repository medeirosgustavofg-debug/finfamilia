import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FinFamília - Controle Financeiro Pessoal",
  description:
    "Gerencie as finanças da sua família com inteligência. Acompanhe receitas, despesas, metas e investimentos em um só lugar.",
  keywords: ["finanças pessoais", "controle financeiro", "orçamento familiar", "planejamento financeiro"],
  authors: [{ name: "FinFamília" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider defaultTheme="dark">{children}</ThemeProvider>
      </body>
    </html>
  );
}
