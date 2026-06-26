import type { Metadata } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import "./globals.css";
import CONFIG from "@/lib/config";

/* ─── Fontlar ───────────────────────────────────────────────
   display → büyük başlıklar, italic vurgular (Archivo — kalın,
             yapılı grotesk; iddialı ama çocukça değil)
   sans    → etiketler, butonlar, body metin (DM Sans — humanist)
   Türkçe karakterler için latin-ext zorunlu.
─────────────────────────────────────────────────────────── */
const displayFont = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: CONFIG.marka,
  description: CONFIG.slogan,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
