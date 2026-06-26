"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CONFIG from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

/* ─── SVG ikonlar ─── */
function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#f4b400" : "none"} stroke={filled ? "none" : "rgba(0,0,0,0.15)"} strokeWidth="1.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

/* ─── Avatar ─── */
function Avatar({ isim }: { isim: string }) {
  const initials = isim.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const palette  = ["#1E1C19", "#1a73e8", "#0f9d58", "#e64a19", "#9c27b0", "#00897b", "#c2a832"];
  const renk     = palette[isim.charCodeAt(0) % palette.length];
  return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
      style={{ backgroundColor: renk, fontFamily: "var(--font-sans)" }}>
      {initials}
    </div>
  );
}

/* ─── Animasyonlu Özet Kart ─────────────────────────────────────
   Scroll'da görününce tetiklenir:
   • Kart y:24→0 fade-in
   • 5 yıldız sırayla scale+rotate spring ile pop-in
   • Puan ve yorum sayısı 0'dan count-up
─────────────────────────────────────────────────────────────── */
function OzetKart() {
  const cardRef  = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLSpanElement>(null);
  const countRef  = useRef<HTMLSpanElement>(null);
  const starsRef  = useRef<(HTMLDivElement | null)[]>([]);

  const { googleOrtalaması, yorumSayisi, googleYorumUrl } = CONFIG.musteriYorumlari;

  useGSAP(() => {
    const trigger = { trigger: cardRef.current, start: "top 82%", once: true };

    /* Kart giriş */
    gsap.from(cardRef.current, { y: 28, opacity: 0, duration: 0.6, ease: "power2.out", scrollTrigger: trigger });

    /* Yıldız stagger pop-in */
    gsap.from(starsRef.current, {
      scale: 0.3,
      rotation: -35,
      opacity: 0,
      duration: 0.42,
      stagger: 0.1,
      ease: "back.out(2)",
      delay: 0.25,
      scrollTrigger: trigger,
    });

    /* Count-up puan */
    const rObj = { val: 0 };
    gsap.to(rObj, {
      val: googleOrtalaması,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: () => { if (ratingRef.current) ratingRef.current.textContent = rObj.val.toFixed(1); },
      scrollTrigger: trigger,
    });

    /* Count-up yorum sayısı */
    const cObj = { val: 0 };
    gsap.to(cObj, {
      val: yorumSayisi,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: () => { if (countRef.current) countRef.current.textContent = Math.round(cObj.val).toString(); },
      scrollTrigger: trigger,
    });
  }, { scope: cardRef });

  return (
    <div
      ref={cardRef}
      style={{
        maxWidth: 420,
        width: "100%",
        backgroundColor: "var(--accent-2)",
        borderRadius: "1.5rem",
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 14px 44px rgba(26,25,23,0.22)",
        padding: "clamp(2rem, 4vw, 2.75rem)",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      {/* Yıldızlar — 4 tam + 1 yarım (4.5 puan, son yıldız dikine ortadan yarım) */}
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} ref={(el) => { starsRef.current[i] = el; }}>
            <svg width="22" height="22" viewBox="0 0 24 24">
              {i === 4 && (
                <defs>
                  <linearGradient id="halfStar" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="50%" stopColor="#f4b400" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.30)" />
                  </linearGradient>
                </defs>
              )}
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={i === 4 ? "url(#halfStar)" : "#f4b400"}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Puan count-up */}
      <div>
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 7vw, 4.5rem)",
            fontWeight: 700,
            color: "var(--accent-3)",
            lineHeight: 1,
            margin: 0,
          }}
        >
          <span ref={ratingRef}>0.0</span>
          <span style={{ fontSize: "0.35em", fontWeight: 300, opacity: 0.6, marginLeft: "0.3em" }}>/ 5</span>
        </p>
      </div>

      {/* Yorum sayısı count-up */}
      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--accent-3)", opacity: 0.85, margin: 0 }}>
        <span ref={countRef}>0</span>+ müşteri yorumu
      </p>

      {/* Google logosu + etiket */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <GoogleIcon />
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent-3)" }}>
          Google Yorumları
        </span>
      </div>
    </div>
  );
}

/* ─── Yorum kartı ─── */
type Yorum = (typeof CONFIG.musteriYorumlari.yorumlar)[number];

function YorumKarti({ yorum }: { yorum: Yorum }) {
  return (
    <div className="flex-shrink-0 rounded-2xl p-5 flex flex-col gap-3 border"
      style={{ width: 300, backgroundColor: "#ffffff", borderColor: "rgba(26,25,23,0.07)", boxShadow: "0 2px 12px rgba(26,25,23,0.04)" }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar isim={yorum.isim} />
          <div>
            <p className="font-semibold text-[13px] leading-none mb-1" style={{ fontFamily: "var(--font-sans)", color: "var(--ink)" }}>{yorum.isim}</p>
            <p className="text-[11px]" style={{ fontFamily: "var(--font-sans)", color: "var(--muted)" }}>{yorum.sure}</p>
          </div>
        </div>
        <GoogleIcon />
      </div>
      <div className="flex gap-0.5">
        {Array.from({ length: yorum.puan }).map((_, i) => <StarIcon key={i} />)}
      </div>
      <p className="text-[13px] leading-relaxed line-clamp-4"
        style={{ fontFamily: "var(--font-sans)", color: "rgba(26,25,23,0.65)" }}>
        {yorum.yorum}
      </p>
    </div>
  );
}

const DOUBLED = [...CONFIG.musteriYorumlari.yorumlar, ...CONFIG.musteriYorumlari.yorumlar];

export default function MusteriYorumlari() {
  return (
    <section className="py-24 md:py-32 overflow-hidden relative" style={{ backgroundColor: "var(--accent-3)" }}>

      {/* Başlık */}
      <div className="container mx-auto px-6 text-center mb-12">
        <p className="text-[10px] tracking-[0.45em] uppercase mb-4 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}>
          Google Yorumları
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ink)", fontSize: "clamp(2rem, 5.5vw, 4rem)", fontWeight: 800 }}>
          Misafirlerimizin{" "}
          <em style={{ color: "var(--accent-2)" }}>Deneyimleri</em>
        </h2>
      </div>

      {/* Özet kart — animasyonlu */}
      <div className="flex justify-center px-6 mb-16">
        <OzetKart />
      </div>

      {/* Satır 1 — sola kayar */}
      <div className="mb-4">
        <div className="flex gap-4" style={{ animation: "scrollLeft 40s linear infinite", width: "max-content" }}>
          {DOUBLED.map((y, i) => <YorumKarti key={i} yorum={y} />)}
        </div>
      </div>

      {/* Satır 2 — sağa kayar */}
      <div>
        <div className="flex gap-4" style={{ animation: "scrollRight 45s linear infinite", width: "max-content" }}>
          {[...DOUBLED].reverse().map((y, i) => <YorumKarti key={i} yorum={y} />)}
        </div>
      </div>

      {/* Kenar soluklaştırma */}
      <div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: "linear-gradient(to right, var(--accent-3), transparent)" }} />
      <div className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: "linear-gradient(to left, var(--accent-3), transparent)" }} />

      {/* CTA */}
      <div className="mt-20 flex flex-col items-center px-6">
        <h3 style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ink)", fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "1.25rem", textAlign: "center" }}>
          Bizi değerlendirin
        </h3>
        <a href={CONFIG.musteriYorumlari.googleYorumUrl} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-[11px] tracking-widest uppercase font-bold shadow-lg transition-all duration-400 hover:opacity-85 hover:scale-[1.03]"
          style={{ fontFamily: "var(--font-sans)", backgroundColor: "var(--accent-2)", color: "var(--light)" }}>
          Google&apos;da Yorum Yaz
        </a>
      </div>
    </section>
  );
}
