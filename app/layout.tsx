import type { Metadata } from "next";
import { Inter, Playfair_Display, Courier_Prime } from "next/font/google";
// 1. A IMPORTAÇÃO DO CSS (Isto é o que traz as cores e o layout de volta)
import "./globals.css"; 

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const courier = Courier_Prime({ weight: "400", subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "REPLICA | Maison Margiela",
  description: "Memory in a fragrance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 2. suppressHydrationWarning: Isto cala o erro causado pelo tradutor do Google
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} ${courier.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}