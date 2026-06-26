"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CONFIG from "@/lib/config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);
  const pathname = usePathname();

  /* Anasayfada navbar şeffaf başlar, diğer sayfalarda opak */
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* En tepedeyken (anasayfa + scroll yok): şeffaf zemin, beyaz yazı.
     Aksi halde (scroll edilince / diğer sayfalar): kırmızı zemin, turuncu yazı. */
  const atTop = isHome && !scrolled;

  const textColor = atTop ? "#ffffff" : "var(--accent-3)";
  const navBg     = atTop ? "transparent" : "var(--accent-2)";

  /* Logo: en tepede (şeffaf zemin) BEYAZ, kaydırınca (kırmızı zemin) SARI.
     Siyah amblemi beyaza filter ile, sarıya ise hazır sarı SVG ile çeviriyoruz. */
  const logoSrc    = menuOpen ? "/logo-sari.svg" : atTop ? "/logo.svg" : "/logo-sari.svg";
  const logoFilter = menuOpen ? "none" : atTop ? "brightness(0) invert(1)" : "none";

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
        style={{ backgroundColor: navBg, backdropFilter: scrolled ? "blur(12px)" : "none" }}
      >
        <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between">

          {/* Sol nav linkleri */}
          <div className="hidden md:flex items-center gap-8">
            {CONFIG.navLinks.slice(0, 2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[12.5px] tracking-[0.18em] uppercase transition-opacity duration-300 hover:opacity-60 font-bold"
                style={{ fontFamily: "var(--font-sans)", color: textColor }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Orta — logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="block" aria-label={CONFIG.marka}>
              <Image
                src={logoSrc}
                alt={CONFIG.marka}
                width={68}
                height={68}
                priority
                className="h-14 w-14 md:h-16 md:w-16 transition-[filter] duration-500"
                style={{ filter: logoFilter }}
              />
            </Link>
          </div>

          {/* Sağ nav linkleri + CTA */}
          <div className="hidden md:flex items-center gap-8">
            {CONFIG.navLinks.slice(2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[12.5px] tracking-[0.18em] uppercase transition-opacity duration-300 hover:opacity-60 font-bold"
                style={{ fontFamily: "var(--font-sans)", color: textColor }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={CONFIG.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCtaHover(true)}
              onMouseLeave={() => setCtaHover(false)}
              className="px-5 py-2.5 rounded-full text-[12px] tracking-widest uppercase font-bold transition-all duration-300 cursor-pointer"
              style={{
                fontFamily: "var(--font-sans)",
                backgroundColor: ctaHover
                  ? atTop ? "var(--accent-3)" : "var(--accent)"
                  : atTop ? "var(--accent-2)" : "var(--accent-3)",
                color: ctaHover
                  ? "var(--accent-2)"
                  : atTop ? "var(--accent-3)" : "var(--accent-2)",
                border: "1.5px solid transparent",
                transform: ctaHover ? "translateY(-1px)" : "none",
              }}
            >
              {CONFIG.ctaMetin}
            </a>
          </div>

          {/* Mobil hamburger */}
          <button
            className="md:hidden ml-auto flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü Aç"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-6 h-[1.5px] transition-all duration-300 origin-center"
                style={{
                  backgroundColor: menuOpen ? "var(--accent-3)" : textColor,
                  transform: i === 0 && menuOpen ? "rotate(45deg) translateY(6.5px)"
                    : i === 2 && menuOpen ? "rotate(-45deg) translateY(-6.5px)"
                    : "none",
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobil overlay */}
      <div
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center transition-all duration-500"
        style={{
          backgroundColor: "var(--accent-2)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
        }}
      >
        <nav className="flex flex-col items-center gap-8">
          {CONFIG.navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="transition-all duration-300"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--accent-3)",
                fontSize: "clamp(2rem, 8vw, 3.5rem)",
                fontStyle: "italic",
                transitionDelay: `${i * 55}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={CONFIG.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-8 py-3 rounded-full text-[11px] tracking-widest uppercase font-bold"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--accent-2)",
              backgroundColor: "var(--accent-3)",
              transitionDelay: `${CONFIG.navLinks.length * 55}ms`,
            }}
          >
            {CONFIG.ctaMetin}
          </a>
        </nav>
      </div>
    </>
  );
}
