"use client";

/*
  BurgerSecici — Kaynak: component-havuzu / TheOneBurgerViewer (theoneburgerbcn.com)
  Ne yapar: 3 kolonlu burger seçimi; hover edilen burger sabit kalıp scale(1.25) olurken
  diğer kolonlar açıklama paneline ve kayan tipografik marquee'ye dönüşür.
  Z Burger uyarlaması: gerçek menü görselleri (Z XXL / Lokum / Mushroom), Türkçe metin,
  renkler arka plan KIRMIZI + ikinci renk SARI.
*/

import { useState } from "react";

type BurgerType = "zxxl" | "lokum" | "mushroom";

type BurgerData = {
  type: BurgerType;
  label: string;
  image: string;
  alt: string;
  description: string;
  words: string[];
};

const BURGERS: Record<BurgerType, BurgerData> = {
  zxxl: {
    type: "zxxl",
    label: "Z XXL",
    image: "/hamburger/z-xxl.png",
    alt: "Z XXL burger — üç köfte, cheddar, karamelize soğan",
    description:
      "Üç köfte, eriyen cheddar ve karamelize soğan. Tek ısırıkta neden iddialı olduğumuzu anlarsın.",
    words: ["Üç Köfte", "Cheddar", "Karamelize", "Z Salça"],
  },
  lokum: {
    type: "lokum",
    label: "Lokum",
    image: "/hamburger/lokum.png",
    alt: "Lokum burger — ağızda dağılan köfte, cheddar, çıtır dokular",
    description:
      "Ağızda dağılan köfte, akan cheddar ve çıtır dokular. Adı gibi: tam lokum kıvamında.",
    words: ["Lokum", "Cheddar", "Çıtır", "Bol Sos"],
  },
  mushroom: {
    type: "mushroom",
    label: "Mushroom",
    image: "/hamburger/mushroom.png",
    alt: "Mushroom burger — sote mantar, dana köfte, cheddar",
    description:
      "Sote mantar, dana köfte ve cheddar. Topraktan gelen derin lezzet — mantar sevenlere.",
    words: ["Mantar", "Sote", "Cheddar", "Dana Köfte"],
  },
};

const COLUMN_TYPES: BurgerType[] = ["zxxl", "lokum", "mushroom"];

function BurgerCard({
  burger,
  active,
  onEnter,
}: {
  burger: BurgerData;
  active: boolean;
  onEnter: () => void;
}) {
  const goToBurgerMenu = () => {
    window.location.href = "/menu?kategori=burgerler";
  };

  return (
    <article
      className="one-burger-card"
      role="button"
      onClick={goToBurgerMenu}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToBurgerMenu();
        }
      }}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onBlur={() => undefined}
      tabIndex={0}
      aria-label={burger.label}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={`one-burger-img${active ? " is-active" : ""}`}
        src={burger.image}
        alt={burger.alt}
        loading="lazy"
        draggable={false}
      />
      <p className="one-burger-label">{burger.label}.</p>
    </article>
  );
}

function DescriptionPanel({ burger }: { burger: BurgerData }) {
  return (
    <article className="one-desc-panel" key={`desc-${burger.type}`}>
      <p>{burger.description}</p>
    </article>
  );
}

function SlidingTextPanel({ burger }: { burger: BurgerData }) {
  const row = [...burger.words, ...burger.words, ...burger.words];

  return (
    <article className="one-slide-panel" key={`slide-${burger.type}`} aria-hidden="true">
      <div className="one-slide-rail is-left">
        {row.map((word, index) => (
          <span key={`a-${word}-${index}`}>{word}</span>
        ))}
      </div>
      <div className="one-slide-rail is-right">
        {row.map((word, index) => (
          <span key={`b-${word}-${index}`}>{word}</span>
        ))}
      </div>
      <div className="one-slide-rail is-left is-small">
        {row.map((word, index) => (
          <span key={`c-${word}-${index}`}>{word}</span>
        ))}
      </div>
    </article>
  );
}

export default function BurgerSecici() {
  const [hovered, setHovered] = useState<BurgerType | null>(null);

  const updateHoverFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const index = Math.max(0, Math.min(2, Math.floor((x / rect.width) * 3)));
    const next = COLUMN_TYPES[index];
    setHovered((current) => (current === next ? current : next));
  };

  const zxxl = BURGERS.zxxl;
  const lokum = BURGERS.lokum;
  const mushroom = BURGERS.mushroom;

  const cells = !hovered
    ? [
        <BurgerCard key="zxxl" burger={zxxl} active={false} onEnter={() => setHovered("zxxl")} />,
        <BurgerCard key="lokum" burger={lokum} active={false} onEnter={() => setHovered("lokum")} />,
        <BurgerCard key="mushroom" burger={mushroom} active={false} onEnter={() => setHovered("mushroom")} />,
      ]
    : hovered === "zxxl"
      ? [
          <BurgerCard key="zxxl" burger={zxxl} active onEnter={() => setHovered("zxxl")} />,
          <DescriptionPanel key="zxxl-desc" burger={zxxl} />,
          <SlidingTextPanel key="zxxl-slide" burger={zxxl} />,
        ]
      : hovered === "lokum"
        ? [
            <SlidingTextPanel key="lokum-slide" burger={lokum} />,
            <BurgerCard key="lokum" burger={lokum} active onEnter={() => setHovered("lokum")} />,
            <DescriptionPanel key="lokum-desc" burger={lokum} />,
          ]
        : [
            <DescriptionPanel key="mushroom-desc" burger={mushroom} />,
            <SlidingTextPanel key="mushroom-slide" burger={mushroom} />,
            <BurgerCard key="mushroom" burger={mushroom} active onEnter={() => setHovered("mushroom")} />,
          ];

  const mobileCells = [
    <BurgerCard key="mobile-zxxl-burger" burger={zxxl} active onEnter={() => undefined} />,
    <DescriptionPanel key="mobile-zxxl-desc" burger={zxxl} />,
    <SlidingTextPanel key="mobile-zxxl-slide" burger={zxxl} />,
    <SlidingTextPanel key="mobile-lokum-slide" burger={lokum} />,
    <BurgerCard key="mobile-lokum-burger" burger={lokum} active onEnter={() => undefined} />,
    <DescriptionPanel key="mobile-lokum-desc" burger={lokum} />,
    <DescriptionPanel key="mobile-mushroom-desc" burger={mushroom} />,
    <SlidingTextPanel key="mobile-mushroom-slide" burger={mushroom} />,
    <BurgerCard key="mobile-mushroom-burger" burger={mushroom} active onEnter={() => undefined} />,
  ];

  return (
    <section className="one-section" aria-label="Z Burger seçici">
      <style>{`
        .one-section {
          width: 100%;
          padding: clamp(2.5rem, 5vw, 5rem) 0;
          background: var(--accent-3);     /* SARI üst/alt bantlar (karelerin dışı) */
          color: var(--light);
          overflow: clip;
          font-family: var(--font-display), Impact, sans-serif;
        }

        .one-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          width: 100%;
          border: 2px solid var(--primary);
          border-left: 0;
          border-right: 0;
          background: var(--accent-2);
        }

        .one-grid > * + * {
          border-left: 2px solid var(--primary);
        }

        .one-mobile-grid {
          display: none;
        }

        .one-burger-card,
        .one-desc-panel,
        .one-slide-panel {
          position: relative;
          aspect-ratio: 1 / 1;
          min-width: 0;
          overflow: hidden;
          background: var(--accent-2);
        }

        .one-burger-card {
          cursor: pointer;
          outline: none;
        }

        .one-burger-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          padding: clamp(1.6rem, 4.2vw, 3.9rem);
          object-fit: contain;
          object-position: center;
          transform: scale(1);
          transition: transform 300ms ease-in-out;
          will-change: transform;
          user-select: none;
          filter: drop-shadow(0 18px 26px rgba(0,0,0,0.35));
        }

        .one-burger-card:hover .one-burger-img,
        .one-burger-card:focus-visible .one-burger-img,
        .one-burger-img.is-active {
          transform: scale(1.22);
        }

        .one-burger-label {
          position: absolute;
          right: clamp(1.25rem, 3.1vw, 5rem);
          bottom: clamp(1rem, 2.15vw, 3rem);
          z-index: 2;
          margin: 0;
          font-family: var(--font-display), Impact, sans-serif;
          font-weight: 900;
          font-style: italic;
          color: var(--accent-3);          /* SARI etiket */
          font-size: clamp(2rem, 2.65vw, 4.2rem);
          line-height: 1;
          text-align: right;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          user-select: none;
        }

        .one-desc-panel {
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
          padding: clamp(1.5rem, 4.2vw, 5rem);
          text-align: right;
        }

        .one-desc-panel p {
          max-width: 18ch;
          margin: 0;
          font-family: var(--font-sans), sans-serif;
          font-weight: 600;
          color: var(--light);
          font-size: clamp(1.1rem, 2vw, 2.6rem);
          line-height: 1.12;
          animation: one-desc-in 850ms cubic-bezier(.22, 1, .36, 1) both;
        }

        .one-slide-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(1rem, 2vw, 2.2rem);
          background: var(--accent-3);      /* SARI ikinci renk */
          color: var(--accent-2);
        }

        .one-slide-rail {
          display: flex;
          width: max-content;
          gap: clamp(1.5rem, 3vw, 4rem);
          font-family: var(--font-display), Impact, sans-serif;
          font-weight: 900;
          font-style: italic;
          font-size: clamp(2.6rem, 5.2vw, 6.8rem);
          line-height: 0.85;
          white-space: nowrap;
          text-transform: uppercase;
          color: var(--accent-2);           /* kırmızı yazı, sarı zeminde */
          animation: one-marquee-left 12s linear infinite;
          will-change: transform;
        }

        .one-slide-rail.is-right {
          animation-name: one-marquee-right;
        }

        .one-slide-rail.is-small {
          font-weight: 800;
          font-style: normal;
          font-size: clamp(1.4rem, 2.8vw, 3.8rem);
          color: var(--primary);            /* koyu küçük satır */
        }

        .one-slide-rail span {
          display: inline-block;
        }

        @keyframes one-desc-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes one-marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }

        @keyframes one-marquee-right {
          from { transform: translateX(-33.333%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 767px) {
          .one-grid {
            grid-template-columns: 1fr;
            border-left: 2px solid var(--primary);
            border-right: 2px solid var(--primary);
          }

          .one-grid > * + * {
            border-left: 0;
            border-top: 2px solid var(--primary);
          }

          .one-burger-card,
          .one-desc-panel,
          .one-slide-panel {
            aspect-ratio: 1.15 / 1;
          }
        }
        @media (max-width: 767px) {
          .one-section {
            padding: clamp(2.5rem, 8vw, 4rem) 0;
          }

          .one-desktop-grid {
            display: none;
          }

          .one-mobile-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            grid-template-rows: repeat(3, minmax(0, 1fr));
            width: 100%;
            aspect-ratio: 1 / 1.25;
            border-top: 2px solid var(--primary);
            border-bottom: 3px solid var(--primary);
            background: var(--accent-2);
          }

          .one-mobile-grid > * {
            width: 100%;
            height: 100%;
            min-height: 0;
            aspect-ratio: auto;
            border-right: 2px solid var(--primary);
            border-bottom: 2px solid var(--primary);
          }

          .one-mobile-grid > *:nth-child(3n) {
            border-right: 0;
          }

          .one-mobile-grid > *:nth-child(n + 7) {
            border-bottom: 0;
          }

          .one-mobile-grid .one-burger-img {
            padding: clamp(0.9rem, 4vw, 1.35rem);
            transform: scale(1);
          }

          .one-mobile-grid .one-burger-card:hover .one-burger-img,
          .one-mobile-grid .one-burger-card:focus-visible .one-burger-img,
          .one-mobile-grid .one-burger-img.is-active {
            transform: scale(1.04);
          }

          .one-mobile-grid .one-burger-label {
            right: 0.5rem;
            bottom: 0.45rem;
            font-size: clamp(0.88rem, 4.7vw, 1.35rem);
          }

          .one-mobile-grid .one-desc-panel {
            padding: clamp(0.55rem, 2.3vw, 0.85rem);
          }

          .one-mobile-grid .one-desc-panel p {
            max-width: 13.5ch;
            font-size: clamp(0.66rem, 2.8vw, 0.88rem);
            line-height: 1.05;
          }

          .one-mobile-grid .one-slide-panel {
            gap: clamp(0.42rem, 1.7vw, 0.7rem);
          }

          .one-mobile-grid .one-slide-rail {
            gap: clamp(0.65rem, 2.6vw, 1rem);
            font-size: clamp(1.25rem, 7.3vw, 2rem);
          }

          .one-mobile-grid .one-slide-rail.is-small {
            font-size: clamp(0.82rem, 4.5vw, 1.2rem);
          }
        }
      `}</style>

      <div
        className="one-grid one-desktop-grid"
        onPointerMove={updateHoverFromPointer}
        onPointerLeave={() => setHovered(null)}
      >
        {cells}
      </div>

      <div className="one-mobile-grid" aria-label="Z Burger mobil seçici">
        {mobileCells}
      </div>
    </section>
  );
}
