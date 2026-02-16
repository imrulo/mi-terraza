import type { Metadata } from "next";
import { Montserrat, Dancing_Script, Playfair_Display } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mi Terraza | Cuba en Belgrado",
  description: "El auténtico espacio cubano en Belgrado. Comida, música, arte y la verdadera experiencia de Cuba todos los días en Zemun.",
  keywords: ["Cuba Belgrado", "comida cubana Belgrado", "salsa Belgrado", "Mi Terraza", "restaurante cubano", "arte cubano"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${montserrat.variable} ${dancingScript.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
