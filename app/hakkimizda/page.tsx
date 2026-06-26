"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

/* ─── Placeholder görsel ──────────────────────────────────────
   Gerçek görsel gelince: <Image src="..." fill className="object-cover" />
   ile değiştir, dış container'ı position:relative tut.
─────────────────────────────────────────────────────────────── */
function GorselPlaceholder({
  renk = "#2A2520",
  renk2 = "#1E1C18",
  etiket = "Görsel",
}: {
  renk?: string;
  renk2?: string;
  etiket?: string;
}) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: `linear-gradient(145deg, ${renk} 0%, ${renk2} 100%)` }}
    >
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.6rem",
          fontWeight: 600,
          letterSpacing: "0.45em",
          textTransform: "uppercase",
          color: "rgba(244,240,232,0.2)",
          border: "1px solid rgba(244,240,232,0.1)",
          padding: "7px 18px",
          borderRadius: 999,
        }}
      >
        {etiket}
      </span>
    </div>
  );
}

/* ─── Bölüm — sol görsel + sağ metin ────────────────────────── */
function BolumSolGorsel() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const img  = ref.current!.querySelector(".hk-img");
    const text = ref.current!.querySelectorAll(".hk-txt");
    gsap.from(img,  { x: -60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 78%" } });
    gsap.from(text, { y: 32, opacity: 0, duration: 0.95, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 72%" } });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* Sol: görsel */}
        <div
          className="hk-img relative flex-shrink-0 overflow-hidden rounded-3xl w-full lg:w-auto shadow-xl"
          style={{ width: "clamp(280px, 38vw, 480px)", height: "clamp(340px, 48vw, 600px)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hakkimizda/mekan-1.jpg" alt="Z Burger mekânından sıcak bir köşe" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Sağ: metin */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Küçük etiket */}
          <p
            className="hk-txt text-[10px] tracking-[0.5em] uppercase font-bold"
            style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}
          >
            Hikâyemiz
          </p>

          {/* Büyük başlık — düz + italic renkli */}
          <h2
            className="hk-txt"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--ink)",
              fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.08,
            }}
          >
            Burası senin{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent-2)" }}>
              köşen.
            </em>
          </h2>

          {/* İnce ayraç çizgi */}
          <div
            className="hk-txt"
            style={{ width: 40, height: 2, backgroundColor: "var(--accent)" }}
          />

          {/* Paragraf — inline vurgularla */}
          <div
            className="hk-txt"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--muted)",
              fontSize: "clamp(0.95rem, 1.1vw, 1.08rem)",
              lineHeight: 1.85,
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            <p>
              Z Burger,{" "}
              <em
                style={{
                  fontStyle: "italic",
                  color: "var(--ink)",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.15em",
                  fontWeight: 500,
                }}
              >
                Ankara Emek
              </em>
              &apos;te küçük ama sıcak bir köşe olarak doğdu. Amacımız basitti: doğru malzeme,
              dürüst bir burger ve insanın kendini evinde hissettiği bir masa.
            </p>
            <p>
              Sıcak ışıklar, samimi bir atmosfer ve{" "}
              <strong style={{ fontWeight: 700, color: "var(--ink)" }}>
                güler yüzlü bir ekip
              </strong>
              … Burayı sevdiren, tabaktaki lezzet kadar{" "}
              <span style={{ color: "var(--accent-2)", borderBottom: "1.5px solid var(--accent)", paddingBottom: "1px" }}>
                masadaki keyif
              </span>
              .
            </p>
            <p>
              Çünkü bize göre iyi bir burger sadece karın doyurmaz —{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
                günü güzelleştirir.
              </em>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Tam genişlik görsel şeridi ─────────────────────────────── */
function TamGorselSeridi() {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  /* Parallax: scroll ilerledikçe görsel sağdan sola kayar */
  useGSAP(() => {
    gsap.fromTo(
      imgRef.current,
      { x: "4%" },
      {
        x: "-4%",
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="w-full overflow-hidden"
      style={{ height: "clamp(220px, 45vw, 520px)" }}
    >
      <div
        ref={imgRef}
        className="relative h-full"
        style={{ width: "108%", marginLeft: "-4%" }}
      >
        {/* Arka plan — uzun panorama görsel */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hakkimizda/uzun.jpg" alt="Z Burger mekânı" className="absolute inset-0 w-full h-full object-cover" />

        <div className="absolute inset-0 flex items-center justify-center">
          {/* Okunurluk için koyu yıkama */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "linear-gradient(0deg, rgba(26,18,6,0.55) 0%, rgba(26,18,6,0.30) 50%, rgba(26,18,6,0.55) 100%)",
          }} />
          {/* Cam kutu — merkez ifade */}
          <div
            style={{
              position: "relative",
              border: "1.5px solid rgba(255,255,255,0.28)",
              backdropFilter: "blur(14px) saturate(1.3)",
              WebkitBackdropFilter: "blur(14px) saturate(1.3)",
              backgroundColor: "rgba(190,26,26,0.18)",
              padding: "clamp(1.6rem, 3vw, 2.5rem) clamp(2.8rem, 5.5vw, 5.5rem)",
              display: "flex",
              alignItems: "baseline",
              gap: "clamp(0.5rem, 1.4vw, 1rem)",
            }}
          >
            {/* Kelime 1 */}
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: "#ffffff",
              }}
            >
              İddia
            </span>
            {/* Kelime 2 — sarı vurgu */}
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: "var(--accent-3)",
              }}
            >
              &amp; lezzet.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Bölüm — sağ görsel + sol metin ────────────────────────── */
function BolumSagGorsel() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const img  = ref.current!.querySelector(".hk-img");
    const text = ref.current!.querySelectorAll(".hk-txt");
    gsap.from(img,  { x: 60, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 78%" } });
    gsap.from(text, { y: 32, opacity: 0, duration: 0.95, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 72%" } });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row-reverse items-center gap-14 lg:gap-20">

        {/* Sağ: görsel */}
        <div
          className="hk-img relative flex-shrink-0 overflow-hidden rounded-3xl w-full lg:w-auto shadow-xl"
          style={{ width: "clamp(280px, 38vw, 480px)", height: "clamp(340px, 48vw, 600px)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hakkimizda/mekan-2.jpg" alt="Z Burger sofrası ve mekânı" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Sol: metin */}
        <div className="flex-1 flex flex-col gap-6">
          <p
            className="hk-txt text-[10px] tracking-[0.5em] uppercase font-bold"
            style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}
          >
            Mutfağımız
          </p>

          {/* Büyük başlık */}
          <h2
            className="hk-txt"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--ink)",
              fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.08,
            }}
          >
            Her gün taze,
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent-2)" }}>
              her ısırık iddialı.
            </em>
          </h2>

          {/* İnce ayraç */}
          <div
            className="hk-txt"
            style={{ width: 40, height: 2, backgroundColor: "var(--accent)" }}
          />

          {/* Blok alıntı — marka meydan okuması */}
          <blockquote
            className="hk-txt"
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)",
              fontWeight: 500,
              color: "var(--ink)",
              lineHeight: 1.55,
              borderLeft: "3px solid var(--accent-2)",
              paddingLeft: "1.25rem",
              margin: 0,
            }}
          >
            &quot;Dört burger. Tek sorun: hangisi?&quot;
          </blockquote>

          {/* Paragraf */}
          <div
            className="hk-txt"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--muted)",
              fontSize: "clamp(0.95rem, 1.1vw, 1.08rem)",
              lineHeight: 1.85,
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            <p>
              Her köfte günlük, her ekmek taze. XXL, Mix, Mushroom, Hot Chili, Tavuk…{" "}
              <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "1.1em", color: "var(--ink)" }}>
                menümüzdeki her burger
              </span>{" "}
              &quot;bir tane daha&quot; dedirtmek için var.
            </p>
            <p>
              Karamelize soğanından eriyen{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 700 }}>cheddar</strong>
              &apos;ına kadar her detay özenle hazırlanır — çünkü iyi malzeme,{" "}
              <span style={{ color: "var(--accent-2)", borderBottom: "1.5px solid var(--accent)", paddingBottom: "1px" }}>
                lezzetin tek kısa yolu
              </span>
              .
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Sayfa ─────────────────────────────────────────────────── */
export default function HakkimizdaSayfasi() {
  return (
    <div style={{
      backgroundImage: "url(/karsilama/arkaplan.png)",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
    }}>
      <Navbar />

      {/* Sayfa başlığı */}
      <section
        className="flex flex-col items-center text-center px-6"
        style={{ paddingTop: "clamp(5.5rem, 8vw, 7.5rem)", paddingBottom: "clamp(2.5rem, 4vw, 3.5rem)" }}
      >
        <p
          className="text-[10px] tracking-[0.5em] uppercase font-bold mb-5"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)", opacity: 0.9 }}
        >
          Z Burger · Ankara
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--ink)",
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            fontWeight: 800,
            fontStyle: "italic",
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }}
        >
          Bizi{" "}
          <em style={{ fontStyle: "italic", color: "var(--accent-2)" }}>Tanıyın</em>
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            color: "var(--muted)",
            fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
            lineHeight: 1.75,
            maxWidth: "540px",
          }}
        >
          Emek&apos;in köşesinde; sıcak ışıklar, güler yüzlü bir ekip ve &quot;bir tane daha&quot; dedirten burgerler.
        </p>
      </section>

      {/* Sol görsel + sağ metin */}
      <BolumSolGorsel />

      {/* Tam genişlik görsel şeridi */}
      <TamGorselSeridi />

      {/* Sağ görsel + sol metin */}
      <BolumSagGorsel />

      <Footer />
    </div>
  );
}
