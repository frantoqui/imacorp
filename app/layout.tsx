import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IMACORP | Consultoría en Recursos Humanos y Desarrollo Organizacional",
  description:
    "Somos un equipo multidisciplinario apasionado por ayudar a empresas y colaboradores a alcanzar su máximo potencial. Recursos Humanos, Desarrollo Organizacional, Customer Experience y Salud Humana Organizacional.",
  keywords: [
    "IMACORP",
    "Recursos Humanos",
    "Desarrollo Organizacional",
    "Customer Experience",
    "Consultoría empresarial",
    "México",
    "Querétaro",
  ],
  openGraph: {
    title: "IMACORP | Consultoría en Recursos Humanos y Desarrollo Organizacional",
    description:
      "Descubre cómo Imacorp te apoya a adaptarte y prosperar en un mundo en constante evolución.",
    url: "https://imacorpmx.com",
    siteName: "IMACORP",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
