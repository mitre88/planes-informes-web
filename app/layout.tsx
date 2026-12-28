import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Manrope, Sora } from "next/font/google";
import { SITE_BASE_URL } from "@/lib/site-content";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  title: "PowerLink | Conectividad residencial y empresarial",
  description:
    "PowerLink - Tu proveedor de internet de confianza. Instalaciones residenciales y empresariales, cobertura amplia y soporte tecnico especializado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
