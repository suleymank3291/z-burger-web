"use client";

import { useEffect, useRef, useState } from "react";
import CONFIG from "@/lib/config";

/* ─── Slayt verileri: video varsa kullan, yoksa renk bloğu ─── */
const SLIDES =
  CONFIG.sosyalMedya.videolar.length > 0
    ? CONFIG.sosyalMedya.videolar
    : CONFIG.sosyalMedya.placeholderRenkler;

const IS_PLACEHOLDER = CONFIG.sosyalMedya.videolar.length === 0;
const TOTAL = SLIDES.length;
const YAZLAR = CONFIG.sosyalMedya.yazılar;

/* ─── Desktop carousel geometry ─── */
const CENTER_VW = 15;
const SIDE_VW   = 12;
const GAP_VW    = 0.8;
const LABEL_H   = 32;

function virtualRel(real: number, cur: number, total: number): number {
  const mod = ((cur % total) + total) % total;
  const off = real - mod;
  const norm = ((off % total) + total) % total;
  return norm > total / 2 ? norm - total : norm;
}

function getTransform(i: number, cur: number, total: number): string {
  const rel = virtualRel(i, cur, total);
  const n   = Math.abs(rel);
  const s   = Math.sign(rel);
  if (n === 0) return "translateX(-50%)";
  const offset = s * (n * (SIDE_VW + GAP_VW) + (CENTER_VW - SIDE_VW) / 2);
  return `translateX(calc(-50% + ${offset}vw))`;
}

/* ─── Tek slayt: video veya renk bloğu ─── */
function VideoYuvasi({
  slide, isActive, videoRef, onEnded,
}: {
  slide: string;
  isActive: boolean;
  videoRef?: React.RefCallback<HTMLVideoElement>;
  onEnded?: () => void;
}) {
  if (IS_PLACEHOLDER) {
    return (
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ backgroundColor: slide, borderRadius: "inherit" }}
      >
        {isActive && (
          <div
            style={{
              width: 48, height: 48, borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 18, marginLeft: 3 }}>▶</span>
          </div>
        )}
      </div>
    );
  }
  return (
    <video
      ref={videoRef}
      src={slide}
      muted
      playsInline
      onEnded={onEnded}
      className="w-full h-full object-cover"
    />
  );
}

/* ─── Mobil carousel ─── */
function Mobil() {
  const [idx, setIdx] = useState(0);
  const videoRefs  = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStart = useRef(0);

  useEffect(() => {
    if (IS_PLACEHOLDER) return;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = 0; }
    });
  }, [idx]);

  const go = (dir: number) => setIdx((c) => (c + dir + TOTAL) % TOTAL);

  return (
    <div style={{ backgroundImage: "url(/karsilama/arkaplan.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="px-6 pt-12 pb-6 text-center">
        <p className="text-[10px] tracking-[0.45em] uppercase mb-3 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}>
          Sosyal Medya
        </p>
        <h2 className="mb-3"
          style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ink)", fontSize: "clamp(2rem, 8vw, 3rem)", fontWeight: 800 }}>
          Bizi <em style={{ color: "var(--accent-2)" }}>takip edin</em>
        </h2>
        <a href={CONFIG.sosyalMedya.instagramUrl} target="_blank" rel="noopener noreferrer"
          className="text-[11px] tracking-widest uppercase font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}>
          {CONFIG.sosyalMedya.instagramHandle} →
        </a>
      </div>

      <div
        className="overflow-hidden w-full"
        style={{ touchAction: "pan-y" }}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const diff = touchStart.current - e.changedTouches[0].clientX;
          if (diff > 40) go(1);
          else if (diff < -40) go(-1);
        }}
      >
        <div style={{ display: "flex", transform: `translateX(calc(${-idx} * 100vw))`, transition: "transform 400ms cubic-bezier(0.4,0,0.2,1)" }}>
          {SLIDES.map((slide, i) => (
            <div key={i} style={{ width: "100vw", flexShrink: 0, display: "flex", justifyContent: "center", padding: "0 16px" }}>
              <div style={{ height: "calc(100vh - 240px)", aspectRatio: "9/16", borderRadius: "1.25rem", overflow: "hidden" }}>
                <VideoYuvasi
                  slide={slide}
                  isActive={i === idx}
                  videoRef={IS_PLACEHOLDER ? undefined : (el) => { videoRefs.current[i] = el; }}
                  onEnded={i === idx && !IS_PLACEHOLDER ? () => setIdx((c) => (c + 1) % TOTAL) : undefined}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 py-5">
        <span style={{ fontFamily: "var(--font-sans)", color: "var(--ink)", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", opacity: 0.5 }}>
          {YAZLAR[idx % YAZLAR.length]}
        </span>
        <div className="flex gap-2">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: i === idx ? "22px" : "7px", height: "7px", borderRadius: "4px",
              backgroundColor: i === idx ? "var(--accent-2)" : "rgba(30,28,25,0.2)",
              transition: "all 280ms ease", border: "none", cursor: "pointer", padding: 0,
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Desktop carousel ─── */
function Desktop() {
  const [current, setCurrent] = useState(Math.floor(TOTAL / 2));
  const videoRefs  = useRef<(HTMLVideoElement | null)[]>([]);
  const dragStart  = useRef(0);
  const dragging   = useRef(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const wheelLock   = useRef(false);

  useEffect(() => {
    if (IS_PLACEHOLDER) return;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      const isCenter = virtualRel(i, current, TOTAL) === 0;
      if (isCenter) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = 0; }
    });
  }, [current]);

  const go = (dir: number) => setCurrent((c) => c + dir);

  /* Trackpad iki-parmak yatay kaydırma → slayt değiştir.
     React onWheel passive olduğu için preventDefault güvenli olsun diye
     native non-passive listener bağlıyoruz. Dikey kaydırmada sayfa
     normal kayar; yatay baskınsa bir "tık" ilerleriz (cooldown ile). */
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // dikey → sayfa kaysın
      e.preventDefault();
      if (wheelLock.current || Math.abs(e.deltaX) < 12) return;
      wheelLock.current = true;
      setCurrent((c) => c + (e.deltaX > 0 ? 1 : -1));
      setTimeout(() => { wheelLock.current = false; }, 480);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section className="py-16 md:py-24 overflow-hidden" style={{ backgroundImage: "url(/karsilama/arkaplan.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="container mx-auto px-6 text-center mb-10">
        <p className="text-[10px] tracking-[0.45em] uppercase mb-3 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}>
          Sosyal Medya
        </p>
        <h2 className="mb-3"
          style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--ink)", fontSize: "clamp(2rem, 5vw, 4rem)", fontWeight: 800 }}>
          Bizi <em style={{ color: "var(--accent-2)" }}>takip edin</em>
        </h2>
        <a href={CONFIG.sosyalMedya.instagramUrl} target="_blank" rel="noopener noreferrer"
          className="text-[11px] tracking-widest uppercase font-bold hover:underline"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent-2)" }}>
          {CONFIG.sosyalMedya.instagramHandle} →
        </a>
      </div>

      <div
        ref={carouselRef}
        className="relative w-full select-none"
        style={{ height: `calc(${CENTER_VW * 16 / 9}vw + ${LABEL_H}px)` }}
        onPointerDown={(e) => { dragging.current = true; dragStart.current = e.clientX; }}
        onPointerUp={(e) => {
          if (!dragging.current) return;
          dragging.current = false;
          const diff = dragStart.current - e.clientX;
          if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
        }}
      >
        {SLIDES.map((slide, i) => {
          const rel    = virtualRel(i, current, TOTAL);
          const isCenter = rel === 0;
          const absRel = Math.abs(rel);
          const isBuffer = absRel === 4;
          const visible  = absRel <= 3;

          return (
            <div
              key={i}
              className="absolute flex flex-col items-center gap-2"
              style={{
                left: "50%",
                bottom: 0,
                width: isCenter ? `${CENTER_VW}vw` : `${SIDE_VW}vw`,
                transform: getTransform(i, current, TOTAL),
                transition: isBuffer ? "none" : "transform 500ms cubic-bezier(0.4,0,0.2,1), opacity 400ms ease, width 400ms ease",
                opacity: isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.7 : 0.4) : 0,
                pointerEvents: visible ? "auto" : "none",
                cursor: isCenter ? "default" : "pointer",
              }}
              onClick={() => !isCenter && setCurrent(i)}
            >
              <div style={{
                width: "100%",
                aspectRatio: "9/16",
                borderRadius: "0.875rem",
                overflow: "hidden",
                boxShadow: isCenter ? "0 20px 60px rgba(0,0,0,0.25)" : "0 4px 16px rgba(0,0,0,0.08)",
                transition: "box-shadow 400ms ease",
              }}>
                <VideoYuvasi
                  slide={slide}
                  isActive={isCenter}
                  videoRef={IS_PLACEHOLDER ? undefined : (el) => { videoRefs.current[i] = el; }}
                  onEnded={isCenter && !IS_PLACEHOLDER ? () => setCurrent((c) => c + 1) : undefined}
                />
              </div>
              <span style={{
                fontFamily: "var(--font-sans)",
                color: "var(--ink)",
                fontSize: isCenter ? "0.65rem" : "0.58rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                opacity: isCenter ? 0.5 : 0.25,
                textAlign: "center",
                whiteSpace: "nowrap",
                lineHeight: `${LABEL_H}px`,
                transition: "opacity 400ms ease",
              }}>
                {YAZLAR[i % YAZLAR.length]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Dot göstergesi */}
      <div className="flex justify-center gap-2 mt-6">
        {SLIDES.map((_, i) => {
          const active = ((current % TOTAL) + TOTAL) % TOTAL;
          return (
            <button key={i}
              onClick={() => setCurrent((c) => c + virtualRel(i, c, TOTAL))}
              style={{
                width: i === active ? "22px" : "7px", height: "7px", borderRadius: "4px",
                backgroundColor: i === active ? "var(--accent-2)" : "rgba(30,28,25,0.18)",
                transition: "all 280ms ease", border: "none", cursor: "pointer", padding: 0,
              }} />
          );
        })}
      </div>
    </section>
  );
}

export default function SosyalMedya() {
  return (
    <>
      <div className="md:hidden"><Mobil /></div>
      <div className="hidden md:block"><Desktop /></div>
    </>
  );
}
