"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ─── Karşılama — sinematik sahne ─────────────────────────────
   Zemin (kâğıt) en arkada, açılışta sahne boş.
   Section tam ekranı doldurunca timeline oynar (her girişte tekrar):
   1) Kadınlar sağ kenardan SALLANARAK kayıp gelir (hızlı, oyunbaz sway)
   2) Üstlerinde sohbet balonu 0'dan büyüyerek açılır (kuyruk sol kadında)
   3) Soldan hamburger el DÜZ kayıp gelir (biraz daha yavaş), sol kenara dayanır
─────────────────────────────────────────────────────────── */
export default function Karsilama() {
  const sectionRef = useRef<HTMLElement>(null);
  const womenRef   = useRef<HTMLImageElement>(null);
  const bubbleRef  = useRef<HTMLImageElement>(null);
  const handRef    = useRef<HTMLImageElement>(null);
  const logoRef    = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    const w = womenRef.current;
    const b = bubbleRef.current;
    const h = handRef.current;
    const lg = logoRef.current;
    if (!w || !b || !h || !lg) return;

    gsap.set(w, { transformOrigin: "bottom center" });
    gsap.set(b, { transformOrigin: "left bottom" });
    gsap.set(h, { yPercent: -50 });

    const mm = gsap.matchMedia();

    /* Hareketi kapatanlar için: her şey son halinde, animasyon yok */
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set([w, h], { xPercent: 0, rotation: 0 });
      gsap.set(b, { scale: 1, opacity: 1 });
      gsap.set(lg, { scale: 1, opacity: 1, rotation: 0 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* Başlangıç (gizli/dışarıda) durumları — ilk boyamada da doğru olsun.
         NOT: Reveal'i dual-fromTo yerine timeline içi .set + .to ile kuruyoruz;
         böylece aynı elemana aynı anda iki fromTo'nun immediateRender çakışması
         (kadınların bazen kayıp gelmemesi) ortadan kalkar. */
      gsap.set(w, { xPercent: 145, rotation: 15 });
      gsap.set(b, { scale: 0, opacity: 0 });
      gsap.set(h, { xPercent: -135 });
      gsap.set(lg, { scale: 0.5, opacity: 0 });

      /* Logo dönüşü — reveal timeline'ından BAĞIMSIZ, sürekli çalışan ayrı tween.
         (Sonsuz repeat:-1 child'ı restart edilen timeline'a koymak restart
         render'ını bozabiliyordu; ayırınca reveal timeline'ı sonlu + temiz kalır.) */
      gsap.to(lg, { rotation: 360, duration: 9, ease: "none", repeat: -1 });

      /* Reveal timeline'ı paused + SONLU — tetiği ScrollTrigger yönetir.
         Section'a HER tam girişte bir kez oynar; okuma sırasında ufak
         kaydırmalarda TEKRAR ATEŞLEMEZ. Yeniden oynaması için section'ın
         ekrandan tamamen çıkıp geri girmesi gerekir.
         Her .set t0'da başlangıcı yeniden kurar → restart güvenle tekrar oynatır. */
      const tl = gsap.timeline({ paused: true });

      tl.set(w, { xPercent: 145, rotation: 15 }, 0)
        .set(b, { scale: 0, opacity: 0 }, 0)
        .set(h, { xPercent: -135 }, 0)
        .set(lg, { scale: 0.5, opacity: 0 }, 0)

        /* 1) Kadınlar — sağdan kayar + belirgin oyunbaz salınım */
        .to(w, { xPercent: 0, duration: 0.5, ease: "power3.out" }, 0)
        .to(w, { rotation: 0, duration: 1.0, ease: "elastic.out(1, 0.4)" }, 0)

        /* 2) Sohbet balonu — 0'dan büyüyerek (kuyruktan açılır) */
        .to(b, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.32)

        /* 3) Hamburger el — soldan düz kayar, sol kenara dayanır (biraz daha yavaş) */
        .to(h, { xPercent: 0, duration: 0.85, ease: "power3.out" }, 0.5)

        /* 4) En son — ortada logo amblemi büyüyerek reveal olur (dönüş ayrı tween'de) */
        .to(lg, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.7)" }, 1.25);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",     // section'ın üstü %70'e gelince (girişte)
        end: "bottom 30%",    // alt %30'a inince (çıkışta) — tetik çizgileri uzak
        onEnter:     () => tl.restart(),  // aşağı kaydırırken görünüme girince
        onEnterBack: () => tl.restart(),  // yukarı kaydırırken tekrar girince
      });
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-clip"
    >
      {/* Zemin — kâğıt dokusu, en arkada */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/karsilama/arkaplan.png"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover z-0 select-none pointer-events-none"
      />

      {/* Hamburger el — soldan, dikey ortada, sol kenara dayalı */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={handRef}
        src="/karsilama/hamburger-el.png"
        alt="Z Burger tavuk burger"
        className="absolute left-[-8vw] md:left-0 top-[25vh] md:top-1/2 h-[42vh] md:h-[76vh] w-auto z-10 select-none pointer-events-none will-change-transform"
      />

      {/* Kadınlar — sağ alt köşe, taban section alt sınırına çakışık */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={womenRef}
        src="/karsilama/kadinlar-yepyeni.png"
        alt="Dedikodu yapan kadınlar"
        className="absolute bottom-0 md:bottom-0 right-[22vw] md:right-[14vw] h-[44vh] md:h-[66vh] w-auto z-20 select-none pointer-events-none will-change-transform"
      />

      {/* Sohbet balonu — kadınların üstünde, kuyruk sol kadında */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={bubbleRef}
        src="/karsilama/sohbet-balonu.png"
        alt="Hazır ol... çünkü sana bağımlılık yapacak bir BURGER ismi vereceğim!"
        className="absolute top-[42vh] md:top-[12vh] right-[2vw] md:right-[3vw] w-[265px] sm:w-[310px] md:w-[440px] h-auto z-30 select-none pointer-events-none will-change-transform"
      />

      {/* Ortada — en son reveal olan kırmızı logo amblemi */}
      <div className="absolute inset-0 md:left-[18%] md:right-[28%] z-40 flex items-start md:items-center justify-start md:justify-center pointer-events-none pt-[16vh] md:pt-0 pl-[53vw] md:pl-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={logoRef}
          src="/logo-kirmizi.svg"
          alt="Z Burger amblemi"
          className="w-[180px] sm:w-[200px] md:w-[440px] h-auto select-none will-change-transform"
        />
      </div>
    </section>
  );
}
