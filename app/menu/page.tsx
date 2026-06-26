"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";
import menuData from "@/data/menu.json";

/* ─── Veri ────────────────────────────────────────────────────
   Kaynak: yemeksepeti/menu.json (ürün: name, price, desc, img)
   "Poşet" kategorisi (poşet ücreti) menüden çıkarıldı.
   Burger kategorileri büyük-görsel ızgara; diğerleri kompakt liste. */
type Urun = { name: string; price: string; desc: string; img: string };
type Kategori = { title: string; prods: Urun[] };

const GRID_CATEGORIES = new Set(["Fırsat Menüleri", "Burgerler", "Tavuk Burgerler"]);

const KATEGORILER: Kategori[] = (menuData.categories as Kategori[]).filter(
  (c) => c.title !== "Poşet" && c.prods.length > 0
);

const imgSrc = (img: string) => `/menu/${encodeURIComponent(img)}`;

/* ─── Izgara kartı (burgerler — büyük görsel) ─── */
function IzgaraUrun({ u }: { u: Urun }) {
  return (
    <article className="menu-grid-item">
      <div className="menu-grid-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgSrc(u.img)} alt={u.name} loading="lazy" />
      </div>
      <div className="menu-grid-body">
        <div className="menu-grid-head">
          <h3>{u.name}</h3>
          <span className="menu-price">{u.price}</span>
        </div>
        {u.desc && <p className="menu-desc">{u.desc}</p>}
      </div>
    </article>
  );
}

/* ─── Liste satırı (içecek/sos/atıştırmalık — kompakt) ─── */
function ListeUrun({ u }: { u: Urun }) {
  return (
    <article className="menu-list-item">
      <div className="menu-list-thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgSrc(u.img)} alt={u.name} loading="lazy" />
      </div>
      <div className="menu-list-text">
        <h3>{u.name}</h3>
        {u.desc && <p className="menu-desc">{u.desc}</p>}
      </div>
      <span className="menu-price">{u.price}</span>
    </article>
  );
}

export default function MenuSayfasi() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1); // 1: sağdan, -1: soldan

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const kategori = params.get("kategori")?.toLowerCase();
    if (kategori !== "burgerler" && window.location.hash !== "#burgerler") return;

    const burgerIndex = KATEGORILER.findIndex((c) => c.title === "Burgerler");
    if (burgerIndex < 0) return;

    setDir(burgerIndex > 0 ? 1 : -1);
    setActive(burgerIndex);
  }, []);

  const select = (i: number) => {
    if (i === active) return;
    setDir(i > active ? 1 : -1);
    setActive(i);
  };

  const cat = KATEGORILER[active];
  const isGrid = GRID_CATEGORIES.has(cat.title);

  return (
    <>
      <Navbar />
      <style>{`
        .menu-main {
          min-height: 100svh;
          background-image: url(/karsilama/arkaplan.png);
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          padding-top: clamp(6.5rem, 11vw, 9rem);
          padding-bottom: clamp(5rem, 9vw, 8rem);   /* footer ile arasında boşluk */
        }
        .menu-head { text-align: center; padding: 0 1.5rem; margin-bottom: clamp(2rem, 4vw, 3rem); }
        .menu-eyebrow {
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.6rem, 1vw, 0.75rem);
          font-weight: 700; letter-spacing: 0.5em; text-transform: uppercase;
          color: var(--accent-2); margin: 0 0 0.9rem;
        }
        .menu-title {
          font-family: var(--font-display), sans-serif;
          font-style: italic; font-weight: 800;
          color: var(--ink);
          font-size: clamp(2.6rem, 7vw, 5.5rem);
          line-height: 1; letter-spacing: -0.02em; margin: 0;
        }
        .menu-title em { font-style: italic; color: var(--accent-2); }

        /* ── Üst kategori sekmeleri (kartın DIŞINDA) ── */
        .menu-tabs {
          display: flex; flex-wrap: nowrap; justify-content: flex-start;
          gap: 0.5rem; overflow-x: auto;
          padding: 0 clamp(1.25rem, 6vw, 5rem) 0.5rem;
          margin: 0 auto clamp(1.25rem, 2.5vw, 2rem);
          max-width: 1100px;
          scrollbar-width: none;
        }
        .menu-tabs::-webkit-scrollbar { display: none; }
        @media (min-width: 880px) { .menu-tabs { justify-content: center; flex-wrap: wrap; overflow: visible; } }
        .menu-tab {
          flex-shrink: 0;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.66rem, 1.05vw, 0.8rem);
          font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.65rem 1.15rem; border-radius: 999px; cursor: pointer;
          border: 1.5px solid var(--accent-2);
          background: transparent; color: var(--accent-2);
          white-space: nowrap; transition: all 0.25s ease;
        }
        .menu-tab:hover { background: rgba(190,26,26,0.1); }
        .menu-tab.is-active { background: var(--accent-2); color: var(--accent-3); }
        @media (max-width: 879px) {
          .menu-tabs {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.5rem;
            overflow: visible;
            padding: 0 1rem 0.5rem;
            max-width: 100%;
          }

          .menu-tab {
            width: 100%;
            min-width: 0;
            padding: 0.58rem 0.35rem;
            font-size: clamp(0.58rem, 2.65vw, 0.72rem);
            letter-spacing: 0.055em;
            white-space: normal;
            line-height: 1.05;
            text-align: center;
          }
        }

        /* ── Kart — sarı, yumuşak köşe, yanlarda boşluk ── */
        .menu-card-wrap { overflow-x: clip; padding: 0 clamp(1rem, 6vw, 5rem); }
        .menu-card {
          max-width: 1080px; margin: 0 auto;
          background: var(--accent-3);
          border-radius: clamp(1.5rem, 3vw, 2.5rem);
          padding: clamp(1.6rem, 4vw, 3.5rem);
          box-shadow: 0 24px 60px -28px rgba(26,18,6,0.5);
          color: var(--accent-2);
        }
        .menu-card-cat {
          font-family: var(--font-display), sans-serif;
          font-style: italic; font-weight: 800;
          font-size: clamp(1.5rem, 3.4vw, 2.6rem);
          color: var(--accent-2); margin: 0 0 clamp(1.25rem, 2.6vw, 2rem);
          line-height: 1; text-align: center;
        }

        /* slide animasyonu — her geçişte yeniden tetiklenir (key) */
        @keyframes menuFromRight { from { opacity: 0; transform: translateX(42%); } to { opacity: 1; transform: none; } }
        @keyframes menuFromLeft  { from { opacity: 0; transform: translateX(-42%); } to { opacity: 1; transform: none; } }
        .menu-slide-r { animation: menuFromRight 0.5s cubic-bezier(0.22,1,0.36,1) both; }
        .menu-slide-l { animation: menuFromLeft 0.5s cubic-bezier(0.22,1,0.36,1) both; }

        /* ── Izgara (büyük görsel) ── */
        .menu-grid { display: grid; grid-template-columns: 1fr; gap: clamp(1.1rem, 2.4vw, 2rem); }
        @media (min-width: 720px) { .menu-grid { grid-template-columns: 1fr 1fr; } }
        .menu-grid.is-single { grid-template-columns: minmax(0, min(100%, 520px)); justify-content: center; }
        .menu-grid-item {
          background: var(--light); border-radius: 1.25rem; overflow: hidden;
          display: flex; flex-direction: column;
          box-shadow: 0 10px 24px -16px rgba(26,18,6,0.4);
        }
        .menu-grid-img { width: 100%; aspect-ratio: 4 / 3; overflow: hidden; background: #efe8da; }
        .menu-grid-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .menu-grid-body { padding: clamp(1rem, 2vw, 1.5rem); display: flex; flex-direction: column; gap: 0.5rem; background: var(--accent-2); color: var(--accent-3); }
        .menu-grid-head { display: flex; align-items: baseline; justify-content: space-between; gap: 0.75rem; }
        .menu-grid-head h3 {
          font-family: var(--font-display), sans-serif; font-weight: 800; font-style: italic;
          font-size: clamp(1.05rem, 1.8vw, 1.4rem); color: var(--accent-3); margin: 0; line-height: 1.05;
        }
        .menu-grid-body .menu-desc { color: rgba(255,200,30,0.82); }
        .menu-grid-body .menu-price { color: var(--accent-3); }

        /* ── Liste (kompakt) ── */
        .menu-list { display: flex; flex-direction: column; }
        .menu-list-item {
          display: flex; align-items: center; gap: clamp(0.9rem, 2vw, 1.4rem);
          padding: clamp(0.8rem, 1.6vw, 1.1rem) 0;
          border-bottom: 1.5px solid rgba(190,26,26,0.18);
        }
        .menu-list-item:last-child { border-bottom: none; }
        .menu-list-thumb {
          width: clamp(56px, 9vw, 76px); height: clamp(56px, 9vw, 76px);
          flex-shrink: 0; border-radius: 50%; overflow: hidden; background: var(--light);
          box-shadow: 0 6px 14px -8px rgba(26,18,6,0.4);
        }
        .menu-list-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .menu-list-text { flex: 1; min-width: 0; }
        .menu-list-text h3 {
          font-family: var(--font-display), sans-serif; font-weight: 800; font-style: italic;
          font-size: clamp(1rem, 1.7vw, 1.3rem); color: var(--accent-2); margin: 0; line-height: 1.1;
        }

        .menu-desc {
          font-family: var(--font-sans), sans-serif; font-weight: 500;
          font-size: clamp(0.8rem, 1.15vw, 0.95rem); line-height: 1.45;
          color: rgba(190,26,26,0.72); margin: 0;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
        }
        .menu-price {
          font-family: var(--font-sans), sans-serif; font-weight: 800;
          font-size: clamp(0.92rem, 1.5vw, 1.2rem); color: var(--accent-2);
          white-space: nowrap; flex-shrink: 0;
        }

        /* ── Sipariş Ver bloğu (footer'dan boşluklu) ── */
        .menu-order { text-align: center; padding: clamp(3.5rem, 7vw, 6rem) 1.5rem clamp(1rem, 2vw, 2rem); }
        .menu-order h2 {
          font-family: var(--font-display), sans-serif; font-style: italic; font-weight: 800;
          font-size: clamp(2rem, 5vw, 3.6rem); color: var(--ink); margin: 0 0 0.75rem; line-height: 1.02;
        }
        .menu-order h2 em { color: var(--accent-2); font-style: italic; }
        .menu-order p {
          font-family: var(--font-sans), sans-serif; color: var(--muted);
          font-size: clamp(0.95rem, 1.3vw, 1.1rem); margin: 0 auto 1.75rem; max-width: 460px; line-height: 1.6;
        }
        .menu-order a {
          display: inline-flex; align-items: center; gap: 0.5rem;
          font-family: var(--font-sans), sans-serif; font-weight: 800;
          font-size: 0.8rem; letter-spacing: 0.15em; text-transform: uppercase;
          background: var(--accent-2); color: var(--accent-3);
          padding: 1.05rem 2.4rem; border-radius: 999px; text-decoration: none;
          box-shadow: 0 14px 30px -14px rgba(190,26,26,0.6); transition: all 0.25s ease;
        }
        .menu-order a:hover { background: var(--accent-3); color: var(--accent-2); transform: translateY(-2px); }
      `}</style>

      <main className="menu-main">
        {/* Başlık */}
        <div className="menu-head">
          <p className="menu-eyebrow">Z Burger · Menü</p>
          <h1 className="menu-title">
            Tarafını <em>seç.</em>
          </h1>
        </div>

        {/* Üst kategori sekmeleri */}
        <div className="menu-tabs" role="tablist">
          {KATEGORILER.map((c, i) => (
            <button
              key={c.title}
              role="tab"
              aria-selected={i === active}
              className={`menu-tab${i === active ? " is-active" : ""}`}
              onClick={() => select(i)}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Kart — kategoriye göre kayarak değişir */}
        <div className="menu-card-wrap">
          <div
            key={active}
            className={`menu-card ${dir === 1 ? "menu-slide-r" : "menu-slide-l"}`}
          >
            <h2 className="menu-card-cat">{cat.title}</h2>
            {isGrid ? (
              <div className={`menu-grid${cat.prods.length === 1 ? " is-single" : ""}`}>
                {cat.prods.map((u) => <IzgaraUrun key={u.name} u={u} />)}
              </div>
            ) : (
              <div className="menu-list">
                {cat.prods.map((u) => <ListeUrun key={u.name} u={u} />)}
              </div>
            )}
          </div>
        </div>

        {/* Sipariş Ver — footer'dan boşluklu */}
        <div className="menu-order">
          <h2>
            Hazır mısın? <em>Sırada sen varsın.</em>
          </h2>
          <p>Menüyü beğendiysen gerisi kolay. Birkaç tıkla kapına gelsin.</p>
          <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer">
            Yemeksepeti&apos;nde Sipariş Ver →
          </a>
        </div>
      </main>

      <Footer />
    </>
  );
}
