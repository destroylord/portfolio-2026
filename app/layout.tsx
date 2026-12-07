import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Martian_Mono, Schibsted_Grotesk } from "next/font/google";
import { content } from "@/content";
import "./globals.css";

// Font di-host sendiri oleh Next.js: tanpa request ke Google saat halaman dibuka.
const display = Schibsted_Grotesk({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-schibsted" });
const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
});
const mono = Martian_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-martian" });

const title = `${content.name} · ${content.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(content.siteUrl),
  title,
  description: content.description,
  authors: [{ name: content.name }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "profile",
    title,
    description: content.description,
    url: "/",
    locale: "id_ID",
    // TODO: tambahkan images: ["/og.png"] (1200x630) setelah ada foto atau gambar sampul
  },
  twitter: { card: "summary", title, description: content.description },
};

export const viewport: Viewport = {
  themeColor: "#11151c",
  viewportFit: "cover",
};

// Dijalankan sebelum render agar tidak berkedip: tema tersimpan, dan kelas .js untuk animasi.
const headScript = `document.documentElement.classList.add("js");try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
