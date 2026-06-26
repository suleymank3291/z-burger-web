"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CONFIG from "@/lib/config";

gsap.registerPlugin();

/* ─── Placeholder slide renkleri — görsel eklenince kaldırılır ─── */
const SLIDES =
  CONFIG.hero.gorseller.length > 0
    ? CONFIG.hero.gorseller
    : CONFIG.hero.placeholderRenkler;

const isPlaceholder = CONFIG.hero.gorseller.length === 0;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);
  const tagRef       = useRef<HTMLParagraphElement>(null);

  const [current, setCurrent] = useState(0);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [ready, setReady] = useState(false);

  const total      = SLIDES.length;
  const touchStart = useRef(0);
  const wheelLock  = useRef(false);

  const goNext = () => setCurrent((p) => (p + 1) % total);
  const goPrev = () => setCurrent((p) => (p - 1 + total) % total);

  useEffect(() => {
    const iv = setInterval(goNext, 4000);
    const t  = setTimeout(() => setReady(true), 120);
    return () => { clearInterval(iv); clearTimeout(t); };
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    if (wheelLock.current) return;
    if (e.deltaX > 40)       { goNext(); wheelLock.current = true; setTimeout(() => { wheelLock.current = false; }, 700); }
    else if (e.deltaX < -40) { goPrev(); wheelLock.current = true; setTimeout(() => { wheelLock.current = false; }, 700); }
  };

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.25 });
    tl.from(tagRef.current,   { y: 24, opacity: 0, duration: 0.9, ease: "power3.out" })
      .from(titleRef.current, { y: 60, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=0.6");
  }, { scope: containerRef });

  const lines = CONFIG.hero.baslik.split("\n");

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: "#1A1816" }}
      onWheel={handleWheel}
      onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const diff = touchStart.current - e.changedTouches[0].clientX;
        if (diff > 50) goNext();
        else if (diff < -50) goPrev();
      }}
    >
      {/* Slaytlar — görsel veya renk bloğu */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          {isPlaceholder ? (
            /* Placeholder renk bloğu */
            <div className="absolute inset-0" style={{ backgroundColor: slide }} />
          ) : (
            /* Gerçek görsel */
            <Image
              src={slide}
              alt={CONFIG.marka}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          )}
        </div>
      ))}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.34) 45%, rgba(0,0,0,0.66) 100%)",
        }}
      />

      {/* İçerik */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{ marginTop: "-4vh" }}
      >
        {/* Üst etiket */}
        <p
          ref={tagRef}
          className="text-[11px] tracking-[0.45em] uppercase mb-6 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "rgba(255,255,255,0.65)" }}
        >
          {CONFIG.hero.altMetin}
        </p>

        {/* Ana başlık — kalın Archivo, vurgu satırı italic + turuncu */}
        <h1
          ref={titleRef}
          className="leading-[0.95]"
          style={{
            fontFamily: "var(--font-display)",
            color: "#ffffff",
            fontSize: "clamp(2.8rem, 8.5vw, 7.5rem)",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {lines.map((line, i) => {
            const isVurgu = line.trim() === CONFIG.hero.vurgu;
            return (
              <span
                key={i}
                className="block"
                style={
                  isVurgu
                    ? { color: "var(--accent)", fontStyle: "italic" }
                    : undefined
                }
              >
                {line}
              </span>
            );
          })}
        </h1>

        {/* Daire CTA */}
        <a
          href="/menu"
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          className="mt-12 w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center text-[9px] tracking-[0.2em] uppercase font-bold"
          style={{
            fontFamily: "var(--font-sans)",
            border: "1.5px solid rgba(255,255,255,0.6)",
            backgroundColor: ctaHovered ? "var(--accent)" : "transparent",
            borderColor: ctaHovered ? "var(--accent)" : "rgba(255,255,255,0.6)",
            color: ctaHovered ? "var(--primary)" : "#ffffff",
            transform: ctaHovered ? "scale(1.08)" : "scale(1)",
            transition: "background-color 0.45s, transform 0.45s, border-color 0.45s, opacity 0.9s 1.2s",
            opacity: ready ? 1 : 0,
            textAlign: "center",
            lineHeight: 1.5,
            letterSpacing: "0.18em",
          }}
        >
          {CONFIG.hero.buton}
        </a>
      </div>

      {/* Slayt göstergesi */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-400"
            style={{
              width: i === current ? "22px" : "7px",
              height: "7px",
              backgroundColor: i === current ? "#ffffff" : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
