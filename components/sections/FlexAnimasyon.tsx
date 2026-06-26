"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ═══════════════════════════════════════════════════════════════
   FLEX ANİMASYON — "Beynine kazınır"
   ─────────────────────────────────────────────────────────────
   · Kırmızı zemin
   · Sağda X-ray kafatası, alt sınırı section altına çakışık
   · Scroll'a girince kafatasının beyin boşluğunda hamburger 0'dan
     büyüyerek reveal olur, ardından hafif float (yoyo) yapar
   · Aynı scroll ile solda büyük SARI eğik-kalın metin belirir
   · Medya: ig-scrap/flex → public/flex (kafatasi.png, hamburger.png)
═══════════════════════════════════════════════════════════════ */
export default function FlexAnimasyon() {
  const sectionRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const b = burgerRef.current;
    const t = textRef.current;
    if (!b || !t) return;

    const lines = gsap.utils.toArray<HTMLElement>(".flexanim-line");

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(b, { scale: 1, opacity: 1 });
      gsap.set(lines, { opacity: 1, x: 0 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(b, { scale: 0, opacity: 0, transformOrigin: "center center" });
      gsap.set(lines, { opacity: 0, x: -60 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          /* sol sarı metin — soldan kayıp belirir */
          tl.to(lines, {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.13,
          }, 0);

          /* beyin boşluğunda hamburger 0'dan büyüyerek reveal */
          tl.to(b, {
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(1.7)",
          }, 0.25);

          /* reveal biter bitmez hafif float başlasın (sonsuz yoyo) */
          tl.add(() => {
            gsap.to(b, {
              yPercent: -16,
              duration: 1.7,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
            gsap.to(b, {
              rotation: 5,
              duration: 2.4,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
            gsap.to(b, {
              scale: 1.04,
              duration: 1.7,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
          });
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="flexanim-section">
      <style>{`
        .flexanim-section {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          overflow: clip;
          background: var(--accent-2);   /* KIRMIZI zemin */
        }

        /* ── Sol sarı metin — kafatası ile sol ekran sınırı arasında ortalı ── */
        .flexanim-text {
          position: absolute;
          z-index: 3;
          top: 50%;
          left: 0;
          width: clamp(280px, 53vw, 1020px);
          transform: translateY(-50%);
          padding: 0 clamp(1.5rem, 4vw, 3.5rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .flexanim-line {
          display: block;
          font-family: var(--font-display), sans-serif;
          font-style: italic;
          font-weight: 900;
          color: var(--accent-3);          /* SARI */
          font-size: clamp(2.4rem, 6vw, 5.4rem);
          line-height: 0.98;
          letter-spacing: -0.02em;
          text-transform: none;
        }
        .flexanim-line.sub {
          font-weight: 800;
          font-size: clamp(1.35rem, 2.9vw, 2.6rem);
          line-height: 1.08;
          margin-top: clamp(1rem, 1.8vw, 1.6rem);
          opacity: 0.96;
        }

        /* ── Sağ kafatası + beyin burger ── */
        .flexanim-skull-wrap {
          position: absolute;
          right: clamp(-4vw, 0vw, 2vw);
          bottom: 0;
          height: clamp(420px, 92vh, 1000px);
          aspect-ratio: 1 / 1;
          z-index: 2;
          pointer-events: none;
        }
        .flexanim-skull {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: bottom center;
          user-select: none;
        }
        /* burger beyin boşluğuna oturur (kafatası kutusunun yüzdesiyle) */
        .flexanim-burger {
          position: absolute;
          top: 16%;
          left: 38%;
          width: 36%;
          height: auto;
          z-index: 3;
          filter: drop-shadow(0 12px 22px rgba(0,0,0,0.4));
          user-select: none;
          will-change: transform;
        }

        @media (max-width: 820px) {
          .flexanim-text {
            top: clamp(4rem, 11vh, 7rem);
            left: 50%;
            width: 92vw;
            max-width: 92vw;
            transform: translateX(-50%);
            padding: 0 1rem;
          }

          .flexanim-line {
            font-size: clamp(3rem, 12.5vw, 4.45rem);
            line-height: 0.95;
          }

          .flexanim-line.sub {
            font-size: clamp(1.55rem, 6.1vw, 2.15rem);
            line-height: 1.02;
          }
          .flexanim-skull-wrap {
            right: 50%;
            transform: translateX(50%);
            height: clamp(360px, 56vh, 560px);
          }
        }
      `}</style>

      {/* Sol — büyük sarı eğik metin */}
      <div className="flexanim-text" ref={textRef}>
        <span className="flexanim-line">Bir ısırık, beynine kazınır.</span>
        <span className="flexanim-line sub">
          Sonrası malum: başka hiçbir şey düşünemezsin.
        </span>
      </div>

      {/* Sağ — kafatası, alt sınır flush, beyinde burger */}
      <div className="flexanim-skull-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="flexanim-skull" src="/flex/kafatasi.png" alt="Röntgen kafatası" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={burgerRef}
          className="flexanim-burger"
          src="/flex/hamburger.png"
          alt="Z Burger — aklına kazınan lezzet"
        />
      </div>
    </section>
  );
}
