"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ═══════════════════════════════════════════════════════════════
   DOĞAL · TAZE · LEZZETLİ — klasik üç-kelime merkez kompozisyonu
   ─────────────────────────────────────────────────────────────
   · Arkaplan: Karşılama'nın kâğıt dokusu (arkaplan.png)
   · Yazılar kırmızı (accent-2), imza italic-display
   · 3 medya YUVARLAK (daire) — metnin etrafına serpiştirilmiş
   · Scroll'a girince daireler ölçeklenip belirir, kelimeler stagger
═══════════════════════════════════════════════════════════════ */

const KELIMELER = ["doğal.", "taze.", "lezzetli."];

const DAIRELER = [
  { src: "/dogaltazelezzetli/dtl-1.jpg", alt: "Z XXL burger", className: "dtl-c1" },
  { src: "/dogaltazelezzetli/dtl-2.jpg", alt: "Üç burger sofrası", className: "dtl-c2" },
  { src: "/dogaltazelezzetli/dtl-3.jpg", alt: "Z XXL yakın çekim", className: "dtl-c3" },
];

export default function DogalTazeLezzetli() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const circles = gsap.utils.toArray<HTMLElement>(".dtl-circle");
      const words = gsap.utils.toArray<HTMLElement>(".dtl-word");

      gsap.set(circles, { opacity: 0, scale: 0.8 });
      gsap.set(words, { opacity: 0, yPercent: 60 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          tl.to(words, {
            opacity: 1,
            yPercent: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
          })
            .to(
              circles,
              {
                opacity: 1,
                scale: 1,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.14,
              },
              0.15
            );
        },
      });

      if (!window.matchMedia("(hover: hover)").matches) return;

      /* ── İmleç parallax — 3 daire farklı derinlikte, belirgin oynar ── */
      const depths = [
        { x: 65, y: 45, r: 6 },   // c1
        { x: -55, y: 60, r: -7 }, // c2
        { x: 75, y: -50, r: 8 },  // c3
      ];
      const xTo = circles.map((c) => gsap.quickTo(c, "x", { duration: 0.7, ease: "power3.out" }));
      const yTo = circles.map((c) => gsap.quickTo(c, "y", { duration: 0.7, ease: "power3.out" }));
      const rTo = circles.map((c) => gsap.quickTo(c, "rotation", { duration: 0.9, ease: "power3.out" }));

      const onMove = (e: PointerEvent) => {
        const r = sectionRef.current!.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);   // -1..1
        const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);  // -1..1
        circles.forEach((_, i) => {
          const d = depths[i % depths.length];
          xTo[i](nx * d.x);
          yTo[i](ny * d.y);
          rTo[i](nx * d.r);
        });
      };
      const onLeave = () => {
        circles.forEach((_, i) => { xTo[i](0); yTo[i](0); rTo[i](0); });
      };

      const el = sectionRef.current!;
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="dtl-section">
      <style>{`
        .dtl-section {
          position: relative;
          width: 100%;
          overflow: clip;
          padding: clamp(5rem, 11vw, 9rem) 0;
          background: var(--light);
        }
        .dtl-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
          user-select: none;
          pointer-events: none;
        }
        /* metin okunurluğu için çok hafif merkezî açık yıkama */
        .dtl-wash {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: radial-gradient(60% 55% at 50% 50%,
            rgba(251,246,238,0.55) 0%,
            rgba(251,246,238,0.20) 55%,
            rgba(251,246,238,0) 100%);
          pointer-events: none;
        }
        .dtl-stage {
          position: relative;
          z-index: 2;
          max-width: 1180px;
          margin: 0 auto;
          min-height: clamp(520px, 60vw, 720px);
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ── Merkez metin ── */
        .dtl-center { position: relative; z-index: 5; text-align: center; }
        .dtl-eyebrow {
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.62rem, 1vw, 0.78rem);
          font-weight: 700;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: var(--accent-2);
          margin: 0 0 clamp(1.2rem, 2.4vw, 2rem);
        }
        .dtl-words { display: flex; flex-direction: column; gap: clamp(0.1rem, 0.4vw, 0.4rem); }
        .dtl-word-wrap { overflow: hidden; line-height: 0.95; }
        .dtl-word {
          display: inline-block;
          font-family: var(--font-display), serif;
          font-style: italic;
          font-weight: 800;
          font-size: clamp(3.2rem, 9.5vw, 8rem);
          letter-spacing: -0.025em;
          color: var(--accent-2);
          line-height: 0.95;
        }
        .dtl-sub {
          margin: clamp(1.6rem, 3vw, 2.4rem) auto 0;
          max-width: 38ch;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.95rem, 1.4vw, 1.15rem);
          font-weight: 500;
          line-height: 1.5;
          color: var(--accent-2);
        }

        /* ── Yuvarlak medyalar ── */
        .dtl-circle {
          position: absolute;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          overflow: hidden;
          border: 5px solid var(--light);
          box-shadow: 0 22px 45px -18px rgba(26,18,6,0.45);
          z-index: 3;
        }
        .dtl-circle img {
          width: 100%; height: 100%;
          object-fit: cover;
          user-select: none;
        }
        .dtl-c1 { width: clamp(150px, 22vw, 290px); top: 1%;  left: -1%; }
        .dtl-c2 { width: clamp(130px, 18vw, 240px); bottom: 2%; left: 7%; }
        .dtl-c3 { width: clamp(160px, 23vw, 300px); top: 14%; right: -1%; }

        @media (max-width: 860px) {
          .dtl-c1 { width: clamp(90px, 23vw, 130px); top: 1%; left: 3%; }
          .dtl-c2 { width: clamp(82px, 21vw, 118px); bottom: 2%; left: 4%; }
          .dtl-c3 { width: clamp(92px, 24vw, 136px); top: 8%; right: 3%; }
        }
      `}</style>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/karsilama/arkaplan.png" alt="" aria-hidden className="dtl-bg" />
      <div className="dtl-wash" aria-hidden />

      <div className="dtl-stage">
        {DAIRELER.map((d) => (
          <div key={d.className} className={`dtl-circle ${d.className}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.src} alt={d.alt} loading="lazy" draggable={false} />
          </div>
        ))}

        <div className="dtl-center">
          <p className="dtl-eyebrow">Z Burger Mutfağı</p>
          <div className="dtl-words">
            {KELIMELER.map((k) => (
              <span key={k} className="dtl-word-wrap">
                <span className="dtl-word">{k}</span>
              </span>
            ))}
          </div>
          <p className="dtl-sub">
            Her gün taze hazırlanan köfte, günlük ekmek ve gerçek malzeme.
            Sade ama iddialı — çünkü lezzet abartıyı sevmez.
          </p>
        </div>
      </div>
    </section>
  );
}
