import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Leandro Souza - Técnico em Eletrotécnica | Salvador - BA",
  description: "Serviços profissionais de eletrotécnica, instalações elétricas, SPDA, CFTV e muito mais. Mais de 15 anos de experiência em Salvador - BA. CRT 03535333512",
  keywords: ["eletrotécnica", "eletricista", "SPDA", "CFTV", "instalações elétricas", "Salvador", "Bahia", "NR10", "NBR 5410", "NBR 5419", "painel elétrico", "sistema de incêndio", "técnico em eletrotécnica", "leandro souza"],
  authors: [{ name: "Leandro Souza" }],
  creator: "Leandro Souza",
  publisher: "Leandro Souza Eletrotécnica",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Leandro Souza - Técnico em Eletrotécnica | Salvador - BA",
    description: "Serviços profissionais de eletrotécnica, instalações elétricas, SPDA, CFTV e muito mais. Mais de 15 anos de experiência.",
    url: "https://leandrosouza.com.br",
    siteName: "Leandro Souza Eletrotécnica",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leandro Souza - Técnico em Eletrotécnica",
    description: "Serviços profissionais de eletrotécnica em Salvador - BA",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
