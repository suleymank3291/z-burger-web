import Link from "next/link";
import CONFIG from "@/lib/config";

export default function Footer() {
  return (
    <footer
      className="py-16 relative z-10"
      style={{ backgroundColor: "var(--accent-2)" }}
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

        {/* Marka */}
        <div className="flex flex-col items-center md:items-start gap-4">
          {/* Logo varsa: <Image src="/logo.svg" ... /> */}
          <span
            className="text-2xl md:text-3xl tracking-widest uppercase"
            style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--accent-3)", fontWeight: 800 }}
          >
            {CONFIG.marka}
          </span>
          <p
            className="text-[15px] font-medium leading-relaxed max-w-xs"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,0.95)" }}
          >
            {CONFIG.slogan}
          </p>
          <p
            className="text-[13px] font-medium"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,0.8)" }}
          >
            {CONFIG.sehir}
          </p>
        </div>

        {/* Sayfalar */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h4
            className="text-[11px] tracking-[0.4em] uppercase mb-2"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,0.9)", fontWeight: 700 }}
          >
            Sayfalar
          </h4>
          {CONFIG.navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[15px] font-semibold transition-opacity duration-300 hover:opacity-100"
              style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,1)" }}
            >
              {l.label} →
            </Link>
          ))}
          <a
            href={CONFIG.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,1)" }}
          >
            {CONFIG.ctaMetin} →
          </a>
        </div>

        {/* İletişim */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h4
            className="text-[11px] tracking-[0.4em] uppercase mb-2"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,0.9)", fontWeight: 700 }}
          >
            Bize Ulaşın
          </h4>
          <a
            href={`tel:${CONFIG.telefon}`}
            className="text-[15px] font-semibold transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,1)" }}
          >
            {CONFIG.telefon}
          </a>
          <a
            href={`https://wa.me/${CONFIG.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,1)" }}
          >
            WhatsApp →
          </a>
          <a
            href={CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,1)" }}
          >
            Instagram →
          </a>
          <p
            className="text-[14px] font-medium leading-relaxed max-w-[260px] mt-1"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,0.9)" }}
          >
            {CONFIG.adres}
          </p>
          <p
            className="text-[13px] font-medium"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(255,200,30,0.8)" }}
          >
            {CONFIG.saat}
          </p>
        </div>
      </div>

      {/* Alt şerit */}
      <div
        className="mt-14 pt-7 text-center text-[13px] font-medium"
        style={{
          borderTop: "1px solid rgba(255,200,30,0.28)",
          fontFamily: "var(--font-sans)",
          color: "rgba(255,200,30,0.7)",
        }}
      >
        © {new Date().getFullYear()} {CONFIG.marka}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
